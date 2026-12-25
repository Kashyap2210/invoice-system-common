import { EntityList } from "../enums/entity-list.enum";

export enum RelationType {
  ONE = "ONE",
  MANY = "MANY",
}

export interface IMappingPropertyEntry {
  sourceProperty: string;
  targetProperty: string;
}

export interface IModelRelationConfig<T extends EntityList = EntityList> {
  relationType: RelationType;
  mappingProperties: IMappingPropertyEntry[];
  searchProperty: string;
  entity: T;
}

export type IModelRelationConfigMap = Partial<{
  [K in EntityList]: IModelRelationConfig<K>;
}>;
