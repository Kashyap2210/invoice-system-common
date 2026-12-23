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
}
