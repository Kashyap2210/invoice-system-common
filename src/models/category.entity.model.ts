import { EntityList } from "../enums/entity-list.enum";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { ICategoryEntity } from "../interfaces/category.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { OrganizationModel } from "./organization.entity.model";

export class CategoryModel extends BaseEntityModel implements ICategoryEntity {
  id: number = 0;
  name: string = "";
  organizationId: number = 0;
  description?: string;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  organization?: OrganizationModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.ORGANIZATION]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "organizationId", targetProperty: "organization" },
      ],
      searchProperty: "id",
      entity: EntityList.ORGANIZATION,
    },
  };

  static populateFromEntity(entity: ICategoryEntity): CategoryModel {
    return Object.assign(new CategoryModel(), entity);
  }
}
