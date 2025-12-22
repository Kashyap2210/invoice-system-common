import { BillingLineItemStatusEnum } from "../enums/billing-line-item-status.enum";
import { DateUtils } from "../helpers/date.utils";
import { getDecimalNoUptoNPlaces } from "../helpers/helper.function.utils";
import { IBillingLineItemEntity } from "../interfaces/billing-line-item.entity.interface";

export class BillingLineItemModel implements IBillingLineItemEntity {
  // identifiers
  id: number;
  billId: number;
  inventoryId: number;

  // rate & quantity
  rateId?: number;
  rateAmount: number;
  quantity: number;

  // tenure
  tenureValue: number;
  normalizedTenureInDays: number;
  startDate: string;
  endDate: string;

  // amounts
  totalAmount: number;

  // description & status
  description: string;
  status: BillingLineItemStatusEnum;

  // audit fields (from IAuditColumnEntity)
  createdOn: Date;
  updatedOn: Date;
  createdBy: number;
  updatedBy: number;

  constructor(data: IBillingLineItemEntity) {
    this.id = data.id;
    this.billId = data.billId;
    this.inventoryId = data.inventoryId;

    this.rateId = data.rateId ?? undefined;
    this.rateAmount = data.rateAmount;
    this.quantity = data.quantity;

    this.tenureValue = data.tenureValue;
    this.normalizedTenureInDays = data.normalizedTenureInDays;
    this.startDate = data.startDate;
    this.endDate = data.endDate;

    this.totalAmount = Number(data.totalAmount);

    this.description = data.description;
    this.status = data.status;

    // audit
    this.createdOn = data.createdOn;
    this.updatedOn = data.updatedOn;
    this.createdBy = data.createdBy;
    this.updatedBy = data.updatedBy;
  }

  getLineItemTotalAmount(): number {
    // calculate number of days between startDate and endDate
    const numberOfDays = new DateUtils().getDaysBetween(
      this.startDate,
      this.endDate
    );

    // then find the rate per day
    const ratePerDay = getDecimalNoUptoNPlaces(
      this.rateAmount / this.normalizedTenureInDays
    );

    // then total number of days * rate per day * quantity gives total amount for that item
    return numberOfDays * ratePerDay * this.quantity;
  }
}
