import { EntityList } from "../enums/entity-list.enum";
import { BadRequestException } from "../exceptions/bad-request.exception";
import { BaseEntityModel } from "../models/base.entity.model";
import {
  EntityListEntityModelMap,
  EntityModelType,
  entityListEntityModelMap,
} from "./entity.utils";
import { EntityType, ISearchV2Response } from "./generics";

/**
 * Helper for extracting typed, relation-populated models from an
 * `ISearchV2Response` returned by `POST /entity/search`.
 *
 * @example
 * const response = await service.entitySearch(token, EntityList.BILLING, {
 *   entities: [{ name: EntityList.CLIENT }, { name: EntityList.BILLING_LINE_ITEM }],
 * });
 * const helper = new EntityFilterDataHelper(response);
 * const billings = helper.getEntityFromList(EntityList.BILLING);
 * // billings[0].client?.name, billings[0].billingLineItems
 */
export class EntityFilterDataHelper {
  entityModelsMap: EntityListEntityModelMap = {} as EntityListEntityModelMap;

  constructor(public searchResponse: ISearchV2Response) {
    this.entityModelsMap = this.populateEntityModelsMap();
  }

  getEntityFromList<T extends EntityList>(name: T): EntityModelType<T>[] {
    return this.entityModelsMap[name] ?? [];
  }

  private populateEntityModelsMap(): EntityListEntityModelMap {
    const responseObj = {} as EntityListEntityModelMap;
    const response = this.searchResponse ?? {};

    for (const key of Object.keys(response) as EntityList[]) {
      const populateFn = entityListEntityModelMap[key];
      if (!populateFn) continue;

      const raw = response[key];
      if (!Array.isArray(raw)) continue;

      (responseObj[key] as EntityModelType<typeof key>[]) = raw.map(
        (entity) => {
          const model = (
            populateFn as (e: typeof entity) => EntityModelType<typeof key>
          )(entity);
          (model as unknown as BaseEntityModel).populateRelations(
            response,
            new Set<string>(),
          );
          return model;
        },
      );
    }

    return responseObj;
  }

  getEntityModelsByFilter<T extends EntityList>(
    entityName: T,
    filter: { key: keyof EntityType<T> & string; value: any[] },
  ): EntityModelType<T>[] {
    const filteredModels = (this.entityModelsMap[entityName] ?? []).filter(
      (model) => filter.value.indexOf((model as any)[filter.key]) !== -1,
    );

    if (filteredModels.length === 0) {
      throw new BadRequestException({
        key: `${filter.key}`,
        message: `${entityName} with values: ${filter.value.join(", ")} not found. Please try with valid values.`,
      });
    }

    return filteredModels;
  }

  getEntityModelByFilter<T extends EntityList>(
    entityName: T,
    filter: { key: keyof EntityType<T> & string; value: any },
  ): EntityModelType<T> {
    const filteredModel = (this.entityModelsMap[entityName] ?? []).filter(
      (model) => (model as any)[filter.key] === filter.value,
    );

    if (filteredModel.length === 0) {
      throw new BadRequestException({
        key: `${filter.key}`,
        message: `${entityName} with values: ${filter.value} not found. Please try with valid values.`,
      });
    }

    return filteredModel[0];
  }

  populateRelationsFor(entityNames: EntityList[]): EntityListEntityModelMap {
    for (const entityName of entityNames) {
      const models = this.entityModelsMap[entityName];
      if (!models) continue;
      for (const model of models) {
        (model as unknown as BaseEntityModel).populateRelations(
          this.searchResponse,
          new Set<string>(), // fresh set per top-level model
        );
      }
    }
    return this.entityModelsMap;
  }

  mergeEntity<T extends EntityList>(
    entityName: T,
    savedEntity: EntityType<T>,
  ): EntityModelType<T> {
    const populateFn = entityListEntityModelMap[entityName];

    // Keep the raw response bucket in sync so relation hydration (including
    // populateRelationsFor) sees newly created/updated entities too.
    const rawBucket = (this.searchResponse[entityName] ??
      []) as EntityType<T>[];
    const savedId = (savedEntity as { id?: number }).id;
    const rawIndex = rawBucket.findIndex(
      (entity) => (entity as { id?: number }).id === savedId,
    );
    if (rawIndex >= 0) {
      rawBucket[rawIndex] = savedEntity;
    } else {
      rawBucket.push(savedEntity);
    }
    (this.searchResponse as Record<string, unknown>)[entityName] = rawBucket;

    const model = (populateFn as (e: EntityType<T>) => EntityModelType<T>)(
      savedEntity,
    );

    (model as unknown as BaseEntityModel).populateRelations(
      this.searchResponse,
      new Set<string>(),
    );

    const models = (this.entityModelsMap[entityName] ??
      []) as EntityModelType<T>[];
    const modelIndex = models.findIndex(
      (existing) => (existing as { id?: number }).id === savedId,
    );
    if (modelIndex >= 0) {
      models[modelIndex] = model;
    } else {
      models.push(model);
    }
    (this.entityModelsMap as Record<string, unknown>)[entityName] = models;

    return model;
  }

  removeEntities<T extends EntityList>(
    entityName: T,
    predicate: (entity: EntityType<T>) => boolean,
  ): void {
    const rawBucket = (this.searchResponse[entityName] ??
      []) as EntityType<T>[];
    (this.searchResponse as Record<string, unknown>)[entityName] =
      rawBucket.filter((entity) => !predicate(entity));

    const models = (this.entityModelsMap[entityName] ??
      []) as EntityModelType<T>[];
    (this.entityModelsMap as Record<string, unknown>)[entityName] =
      models.filter((model) => !predicate(model as unknown as EntityType<T>));
  }
}
