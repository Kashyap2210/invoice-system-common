import { EntityList } from "../enums/entity-list.enum";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IInventoryEntity } from "../interfaces/inventory.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { CategoryModel } from "./category.entity.model";
import type { OrganizationModel } from "./organization.entity.model";
import type { UserModel } from "./user.entity.model";

export class InventoryModel
  extends BaseEntityModel
  implements IInventoryEntity
{
  id: number = 0;
  name: string = "";
  categoryId: number = 0;
  description: string = "";
  organizationId: number = 0;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  category?: CategoryModel;
  organization?: OrganizationModel;
  createdByUser?: UserModel;
  updatedByUser?: UserModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.CATEGORY]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "categoryId", targetProperty: "category" },
      ],
      searchProperty: "id",
      entity: EntityList.CATEGORY,
    },
    [EntityList.ORGANIZATION]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "organizationId", targetProperty: "organization" },
      ],
      searchProperty: "id",
      entity: EntityList.ORGANIZATION,
    },
    [EntityList.USER]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "createdBy", targetProperty: "createdByUser" },
        { sourceProperty: "updatedBy", targetProperty: "updatedByUser" },
      ],
      searchProperty: "id",
      entity: EntityList.USER,
    },
  };

  static populateFromEntity(entity: IInventoryEntity): InventoryModel {
    return Object.assign(new InventoryModel(), entity);
  }
}
