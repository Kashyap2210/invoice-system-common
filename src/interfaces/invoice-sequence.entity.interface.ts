import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";

export interface IInvoiceSequenceEntity extends IAuditColumnEntity {
  id: number;
  billingId?: number | null;
  invoiceNo?: string | null;
}
