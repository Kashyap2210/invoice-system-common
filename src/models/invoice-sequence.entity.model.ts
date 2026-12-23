import { EntityList } from "../enums/entity-list.enum";
import type { Nullable } from "../helpers/generics";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IInvoiceSequenceEntity } from "../interfaces/invoice-sequence.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { BillingModel } from "./billing.entity.model";

export class InvoiceSequenceModel
  extends BaseEntityModel
  implements IInvoiceSequenceEntity
{
  id: number = 0;
  billingId?: Nullable<number>;
  invoiceNo?: Nullable<string>;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  billing?: BillingModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.BILLING]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "billingId", targetProperty: "billing" },
      ],
      searchProperty: "id",
      entity: EntityList.BILLING,
    },
  };

  static populateFromEntity(
    entity: IInvoiceSequenceEntity,
  ): InvoiceSequenceModel {
    return Object.assign(new InvoiceSequenceModel(), entity);
  }
}
