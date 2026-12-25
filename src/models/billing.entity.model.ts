import { BillingStatusEnum } from "../enums/billing.status.enum";
import { EntityList } from "../enums/entity-list.enum";
import { BillingRateTenureEnum } from "../enums/tenure.enum";
import type { Nullable } from "../helpers/generics";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IBillingEntity } from "../interfaces/billing.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { BillingLineItemModel } from "./billing-line-item.entity.model";
import type { ClientModel } from "./client.entity.model";
import type { InvoiceSequenceModel } from "./invoice-sequence.entity.model";
import type { OrganizationModel } from "./organization.entity.model";
import type { UserModel } from "./user.entity.model";

export class BillingModel extends BaseEntityModel implements IBillingEntity {
  id: number = 0;
  startDate: string = "";
  endDate: string = "";
  clientId: number = 0;
  billingRateTenure: BillingRateTenureEnum = BillingRateTenureEnum.MONTHLY;
  organizationId: number = 0;
  invoiceNo: string = "";
  invoiceUrl: Nullable<string> = null;
  referenceClientId: number = 0;
  totalAmount: number = 0;
  discount: number = 0;
  status: BillingStatusEnum = BillingStatusEnum.PENDING_APPROVAL;
  netBillingAmount: number = 0;
  accountNumber?: string;
  ifscCode?: string;
  gstNumber?: string;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  client?: ClientModel;
  referenceClient?: ClientModel;
  organization?: OrganizationModel;
  billingLineItems?: BillingLineItemModel[];
  invoiceSequence?: InvoiceSequenceModel;
  createdByUser?: UserModel;
  updatedByUser?: UserModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.CLIENT]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "clientId", targetProperty: "client" },
        {
          sourceProperty: "referenceClientId",
          targetProperty: "referenceClient",
        },
      ],
      searchProperty: "id",
      entity: EntityList.CLIENT,
    },
    [EntityList.ORGANIZATION]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "organizationId", targetProperty: "organization" },
      ],
      searchProperty: "id",
      entity: EntityList.ORGANIZATION,
    },
    [EntityList.BILLING_LINE_ITEM]: {
      relationType: RelationType.MANY,
      mappingProperties: [
        { sourceProperty: "id", targetProperty: "billingLineItems" },
      ],
      searchProperty: "billId",
      entity: EntityList.BILLING_LINE_ITEM,
    },
    [EntityList.INVOICE_SEQUENCE_ENTITY]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "id", targetProperty: "invoiceSequence" },
      ],
      searchProperty: "billingId",
      entity: EntityList.INVOICE_SEQUENCE_ENTITY,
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

  static populateFromEntity(entity: IBillingEntity): BillingModel {
    return Object.assign(new BillingModel(), entity);
  }
}
