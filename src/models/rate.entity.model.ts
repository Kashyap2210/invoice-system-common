import { CurrencyEnum } from "../enums/currency.enum";
import { EntityList } from "../enums/entity-list.enum";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IRateEntity } from "../interfaces/rate.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { InventoryModel } from "./inventory.entity.model";
import type { OrganizationModel } from "./organization.entity.model";

export class RateModel extends BaseEntityModel implements IRateEntity {
  id: number = 0;
  currency: CurrencyEnum = CurrencyEnum.INR;
  inventoryId: number = 0;
  organizationId: number = 0;
  rate: number = 0;
  startDate: string = "";
  endDate: string = "";

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  inventory?: InventoryModel;
  organization?: OrganizationModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.INVENTORY]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "inventoryId", targetProperty: "inventory" },
      ],
      searchProperty: "id",
      entity: EntityList.INVENTORY,
    },
    [EntityList.ORGANIZATION]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "organizationId", targetProperty: "organization" },
      ],
      searchProperty: "id",
      entity: EntityList.ORGANIZATION,
    },
  };

  static populateFromEntity(entity: IRateEntity): RateModel {
    return Object.assign(new RateModel(), entity);
  }
}
