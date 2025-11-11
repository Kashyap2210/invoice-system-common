import { EntityList } from "../enums/entity-list.enum";
import { IBillingLineItemEntity } from "../interfaces/billing-line-item.entity.interface";
import { IBillingEntity } from "../interfaces/billing.entity.interface";
import { ICategoryEntity } from "../interfaces/category.entity.interface";
import { IClientEntity } from "../interfaces/client.entity.interface";
import { IInventoryEntity } from "../interfaces/inventory.entity.interface";
import { IInvoiceSequenceEntity } from "../interfaces/invoice-sequence.entity.interface";
import { IOrganizationEntity } from "../interfaces/organization.entity.interface";
import { IRateEntity } from "../interfaces/rate.entity.interface";
import { IUserEntity } from "../interfaces/user.entity.interface";
import { IAuditColumnEntity } from "./audit-column.entity.interface";

export type IEntityFilterData<T extends EntityType<EntityList>> = {
  [K in keyof T]?: T[K][];
};

export type IEntityCreateDto<T> = Omit<T, "id" | keyof IAuditColumnEntity>;

export type IEntityUpdateDto<T> = Omit<
  Partial<T>,
  "id" | keyof IAuditColumnEntity
>;

export type EntityType<T extends EntityList> = T extends EntityList.CATEGORY
  ? ICategoryEntity
  : T extends EntityList.CLIENT
  ? IClientEntity
  : T extends EntityList.INVENTORY
  ? IInventoryEntity
  : T extends EntityList.RATE
  ? IRateEntity
  : T extends EntityList.ORGANIZATION
  ? IOrganizationEntity
  : T extends EntityList.USER
  ? IUserEntity
  : T extends EntityList.BILLING
  ? IBillingEntity
  : T extends EntityList.BILLING_LINE_ITEM
  ? IBillingLineItemEntity
  : T extends EntityList.INVOICE_SEQUENCE_ENTITY
  ? IInvoiceSequenceEntity
  : never;
