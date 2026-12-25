import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";
import type { Nullable } from "../helpers/generics";

export interface IInvoiceSequenceEntity extends IAuditColumnEntity {
  id: number;
  billingId?: Nullable<number>;
  invoiceNo?: Nullable<string>;
}
