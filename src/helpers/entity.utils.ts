import { EntityList } from "../enums/entity-list.enum";
import { BillingLineItemModel } from "../models/billing-line-item.entity.model";
import { BillingModel } from "../models/billing.entity.model";
import { CategoryModel } from "../models/category.entity.model";
import { ClientModel } from "../models/client.entity.model";
import { InventoryModel } from "../models/inventory.entity.model";
import { InvoiceSequenceModel } from "../models/invoice-sequence.entity.model";
import { OrganizationModel } from "../models/organization.entity.model";
import { RateModel } from "../models/rate.entity.model";
import { UserModel } from "../models/user.entity.model";
import { EntityType } from "./generics";

export type EntityModelType<T extends EntityList> =
  T extends EntityList.CATEGORY
    ? CategoryModel
    : T extends EntityList.CLIENT
      ? ClientModel
      : T extends EntityList.INVENTORY
        ? InventoryModel
        : T extends EntityList.RATE
          ? RateModel
          : T extends EntityList.ORGANIZATION
            ? OrganizationModel
            : T extends EntityList.USER
              ? UserModel
              : T extends EntityList.BILLING
                ? BillingModel
                : T extends EntityList.BILLING_LINE_ITEM
                  ? BillingLineItemModel
                  : T extends EntityList.INVOICE_SEQUENCE_ENTITY
                    ? InvoiceSequenceModel
                    : never;

export type EntityListEntityModelMap = {
  [T in EntityList]: EntityModelType<T>[];
};

export type EntityListEntityModelFactoryMap = {
  [T in EntityList]: (entity: EntityType<T>) => EntityModelType<T>;
};

/**
 * Factory map from EntityList to each model's `populateFromEntity`.
 * Wrapped in arrow functions so circular imports between BaseEntityModel and
 * the model classes never dereference a partially-initialized class.
 */
export const entityListEntityModelMap: EntityListEntityModelFactoryMap = {
  [EntityList.CATEGORY]: (entity) => CategoryModel.populateFromEntity(entity),
  [EntityList.CLIENT]: (entity) => ClientModel.populateFromEntity(entity),
  [EntityList.INVENTORY]: (entity) => InventoryModel.populateFromEntity(entity),
  [EntityList.RATE]: (entity) => RateModel.populateFromEntity(entity),
  [EntityList.ORGANIZATION]: (entity) =>
    OrganizationModel.populateFromEntity(entity),
  [EntityList.USER]: (entity) => UserModel.populateFromEntity(entity),
  [EntityList.BILLING]: (entity) => BillingModel.populateFromEntity(entity),
  [EntityList.BILLING_LINE_ITEM]: (entity) =>
    BillingLineItemModel.populateFromEntity(entity),
  [EntityList.INVOICE_SEQUENCE_ENTITY]: (entity) =>
    InvoiceSequenceModel.populateFromEntity(entity),
};
