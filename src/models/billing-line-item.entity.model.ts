import { BillingLineItemStatusEnum } from "../enums/billing-line-item-status.enum";
import { EntityList } from "../enums/entity-list.enum";
import type { Nullable } from "../helpers/generics";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IBillingLineItemEntity } from "../interfaces/billing-line-item.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { BillingModel } from "./billing.entity.model";
import type { InventoryModel } from "./inventory.entity.model";
import type { RateModel } from "./rate.entity.model";
import type { UserModel } from "./user.entity.model";

export class BillingLineItemModel
  extends BaseEntityModel
  implements IBillingLineItemEntity
{
  id: number = 0;
  billId: number = 0;
  inventoryId: number = 0;
  description: string = "";
  rateId?: Nullable<number>;
  rateAmount: number = 0;
  quantity: number = 0;
  tenureValue: number = 0;
  normalizedTenureInDays: number = 0;
  totalAmount: number = 0;
  startDate: string = "";
  endDate: string = "";
  status: BillingLineItemStatusEnum = BillingLineItemStatusEnum.ACTIVE;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  billing?: BillingModel;
  inventory?: InventoryModel;
  rate?: RateModel;
  createdByUser?: UserModel;
  updatedByUser?: UserModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.BILLING]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "billId", targetProperty: "billing" },
      ],
      searchProperty: "id",
      entity: EntityList.BILLING,
    },
    [EntityList.INVENTORY]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "inventoryId", targetProperty: "inventory" },
      ],
      searchProperty: "id",
      entity: EntityList.INVENTORY,
    },
    [EntityList.RATE]: {
      relationType: RelationType.ONE,
      mappingProperties: [{ sourceProperty: "rateId", targetProperty: "rate" }],
      searchProperty: "id",
      entity: EntityList.RATE,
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

  static populateFromEntity(
    entity: IBillingLineItemEntity,
  ): BillingLineItemModel {
    return Object.assign(new BillingLineItemModel(), entity);
  }
}
