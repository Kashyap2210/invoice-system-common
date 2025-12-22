import { BillingStatusEnum } from "../enums/billing.status.enum";
import { EntityList } from "../enums/entity-list.enum";
import { BillingRateTenureEnum } from "../enums/tenure.enum";
import { EntityType } from "../helpers/generics";
import { getDecimalNoUptoNPlaces } from "../helpers/helper.function.utils";
import { BillingLineItemModel } from "./billing-line-item-model";

export class BillingModel implements EntityType<EntityList.BILLING> {
  // identifiers
  id: number;
  organizationId: number;
  clientId: number;
  referenceClientId: number;

  // billing period
  startDate: string;
  endDate: string;
  billingRateTenure: BillingRateTenureEnum;

  // invoice details
  invoiceNo: string;
  invoiceUrl: string | null;

  // amounts
  totalAmount: number;
  discount: number;
  netBillingAmount: number;

  // bank / tax details
  accountNumber?: string;
  ifscCode?: string;
  gstNumber?: string;

  // status
  status: BillingStatusEnum;

  // audit fields (from IAuditColumnEntity)
  createdOn: Date;
  updatedOn: Date;
  createdBy: number;
  updatedBy: number;

  constructor(data: EntityType<EntityList.BILLING>) {
    this.id = data.id;
    this.organizationId = data.organizationId;
    this.clientId = data.clientId;
    this.referenceClientId = data.referenceClientId ?? undefined;

    this.startDate = data.startDate;
    this.endDate = data.endDate;
    this.billingRateTenure = data.billingRateTenure;

    this.invoiceNo = data.invoiceNo;
    this.invoiceUrl = data.invoiceUrl;

    this.totalAmount = Number(data.totalAmount);
    this.discount = data.discount;
    this.netBillingAmount = Number(data.netBillingAmount);

    this.accountNumber = data.accountNumber ?? undefined;
    this.ifscCode = data.ifscCode ?? undefined;
    this.gstNumber = data.gstNumber ?? undefined;

    this.status = data.status;

    this.createdOn = data.createdOn;
    this.updatedOn = data.updatedOn;
    this.createdBy = data.createdBy;
    this.updatedBy = data.updatedBy;
  }

  getBillingStartDate(): string {
    return this.startDate;
  }

  getBillingEndDate(): string {
    return this.endDate;
  }

  static getBillingTotalAmountFromLineItems(
    lineItems: BillingLineItemModel[]
  ): number {
    let totalAmount = 0;

    for (const item of lineItems) {
      totalAmount += item.getLineItemTotalAmount();
    }

    return getDecimalNoUptoNPlaces(totalAmount);
  }

  getNetBillingAmountAfterDiscount(): number {
    return getDecimalNoUptoNPlaces(
      this.totalAmount - (this.totalAmount * this.discount) / 100
    );
  }
}
