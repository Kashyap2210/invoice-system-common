import { EntityList } from "../enums/entity-list.enum";
import { entityListEntityModelMap } from "../helpers/entity.utils";
import { EntityType, ISearchV2Response } from "../helpers/generics";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";

export abstract class BaseEntityModel {
  static relations: IModelRelationConfigMap = {};

  populateRelations(
    searchResponse: ISearchV2Response,
    visited = new Set<string>(),
  ): this {
    const selfKey = `${this.constructor.name}:${(this as any).id}`;
    if (visited.has(selfKey)) return this;
    visited.add(selfKey);

    const relations = (this.constructor as typeof BaseEntityModel).relations;
    const response = searchResponse ?? {};

    for (const key of Object.keys(relations) as EntityList[]) {
      const config = relations[key]!;
      const { relationType, mappingProperties, searchProperty, entity } =
        config;
      const bucket = response[entity] ?? [];
      if (!bucket.length) continue;

      const hydrateEntity = (raw: EntityType<EntityList>) => {
        const hydrated = (
          entityListEntityModelMap[entity] as (e: EntityType<EntityList>) => any
        )(raw);
        hydrated.populateRelations(response, visited);
        return hydrated;
      };

      if (relationType === RelationType.ONE) {
        for (const { sourceProperty, targetProperty } of mappingProperties) {
          const fkValue = (this as any)[sourceProperty];
          if (fkValue == null) continue;
          const match = bucket.find((e: any) => e[searchProperty] === fkValue);
          if (match) {
            (this as any)[targetProperty] = hydrateEntity(match);
          }
        }
      } else {
        const fkValues = mappingProperties
          .map((mp) => (this as any)[mp.sourceProperty])
          .filter((v: any) => v != null);
        const matches = bucket.filter(
          (e: any) => fkValues.indexOf(e[searchProperty]) !== -1,
        );
        const targetProperty = mappingProperties[0]?.targetProperty;
        if (targetProperty && matches.length) {
          (this as any)[targetProperty] = matches.map(hydrateEntity);
        }
      }
    }

    return this;
  }

  /**
   * Returns a plain entity object with all hydrated relation properties
   * stripped out, using the model's `static relations` config as the source
   * of truth. Safe to send in create/update DTOs or TypeORM updates.
   */
  toEntity<T extends object = EntityType<EntityList>>(): T {
    const relations = (this.constructor as typeof BaseEntityModel).relations;
    const relationKeys = new Set<string>();

    for (const relationKey of Object.keys(relations) as EntityList[]) {
      const config = relations[relationKey];
      if (!config) continue;
      for (const { targetProperty } of config.mappingProperties) {
        relationKeys.add(targetProperty);
      }
    }

    const entity: Record<string, unknown> = {};
    for (const key of Object.keys(this)) {
      if (!relationKeys.has(key)) {
        entity[key] = (this as unknown as Record<string, unknown>)[key];
      }
    }

    return entity as T;
  }
}
