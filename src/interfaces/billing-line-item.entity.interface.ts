import { BillingLineItemStatusEnum } from "../enums/billing-line-item-status.enum";
import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";

export interface IBillingLineItemEntity extends IAuditColumnEntity {
  id: number;
  billId: number;
  // clientId: number;
  inventoryId: number;
  description: string;
  rateId?: number | null;
  rateAmount?: number | null;
  quantity: number;
  tenureValue: number;
  normalizedTenureInDays: number;
  totalAmount: number;
  startDate: string;
  endDate: string;
  status: BillingLineItemStatusEnum;
}
