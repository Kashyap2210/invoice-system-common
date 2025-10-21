import { BillingStatusEnum } from "../enums/billing.status.enum";
import { BillingRateTenureEnum } from "../enums/tenure.enum";
import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";

export interface IBillingEntity extends IAuditColumnEntity {
  id: number;
  startDate: string;
  endDate: string;
  clientId: number;
  billingRateTenure: BillingRateTenureEnum;
  organizationId: number;
  invoiceNo: string;
  invoiceUrl: string | null;
  referenceClientId: number;
  totalAmount: number;
  discount: number;
  status: BillingStatusEnum;
  netBillingAmount: number;
  accountNumber?: string;
  ifscCode?: string;
  gstNumber?: string;
}
