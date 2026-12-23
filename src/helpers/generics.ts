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

export enum OrderByDirection {
  ASC = "ASC",
  DESC = "DESC",
}

export type IEntityFilterSearchData<K extends EntityList = EntityList> = {
  name: K;
  include?: IEntityFilterData<EntityType<K>>;
  entities?: IEntityFilterSearchData<EntityList>[];
  relations?: IEntityFilterSearchData<EntityList>[];
  columnKeys?: (keyof EntityType<K>)[];
  orderBy?: Partial<Record<keyof EntityType<K>, OrderByDirection>>;
  limit?: number;
  greaterThan?: EntityType<K>[keyof EntityType<K>];
  lessThan?: EntityType<K>[keyof EntityType<K>];
  ge?: EntityType<K>[keyof EntityType<K>];
  le?: EntityType<K>[keyof EntityType<K>];
};

export type IEntityFilterData<T extends EntityType<EntityList>> = {
  [K in keyof T]?: T[K][];
} & {
  include?: IEntityFilterData<EntityType<EntityList>>;
  columnKeys?: (keyof T)[];
  entities?: IEntityFilterSearchData<EntityList>[];
  relations?: IEntityFilterSearchData<EntityList>[];
  orderBy?: Partial<Record<keyof T, OrderByDirection>>;
  limit?: number;
  greaterThan?: T[keyof T];
  lessThan?: T[keyof T];
  ge?: T[keyof T];
  le?: T[keyof T];
};

export type ISearchV2Response = {
  [key in EntityList]?: EntityType<key>[];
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

export type Nullable<T> = T | null;
