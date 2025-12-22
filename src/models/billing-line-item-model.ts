import { BillingRateTenureEnum } from "../enums/tenure.enum";
import { DateUtils } from "../helpers/date.utils";
import { getDecimalNoUptoNPlaces } from "../helpers/helper.function.utils";
import { IBillingLineItemCreateDto } from "../interfaces/billing-line-item.dto.interface";

export class BillingLineItemCreateModel implements IBillingLineItemCreateDto {
  billId: number;
  inventoryId: number;

  rateId?: number | null;
  rateAmount: number;
  quantity: number;

  tenureValue: number;
  normalizedTenureInDays: number;
  startDate: string;
  endDate: string;

  totalAmount: number;
  description: string;

  constructor(dto: IBillingLineItemCreateDto) {
    this.billId = dto.billId;
    this.inventoryId = dto.inventoryId;

    this.rateId = dto.rateId ?? null;
    this.rateAmount = dto.rateAmount ?? 0;
    this.quantity = dto.quantity;

    this.tenureValue = dto.tenureValue;
    this.normalizedTenureInDays = dto.normalizedTenureInDays;
    this.startDate = dto.startDate;
    this.endDate = dto.endDate;

    this.totalAmount = dto.totalAmount;
    this.description = dto.description;
  }

  /**
   * Calculates and mutates totalAmount
   */
  calculateTotalAmount(): number {
    if (!this.rateAmount || this.quantity <= 0) {
      this.totalAmount = 0;
      return 0;
    }

    const noOfDaysInMonth = new DateUtils().getDaysInMonthFromYYYYMMDD(
      this.endDate
    );

    const numberOfDays = new DateUtils().getDaysBetween(
      this.startDate,
      this.endDate
    );

    const ratePerDay = getDecimalNoUptoNPlaces(
      this.rateAmount / noOfDaysInMonth
    );

    this.totalAmount = getDecimalNoUptoNPlaces(
      numberOfDays * ratePerDay * this.quantity
    );
    return this.totalAmount;
  }

  /**
   * Calculates tenureValue based on billing type
   */
  calculateTenureValue(billingTenureType: BillingRateTenureEnum): number {
    const daysUsed = new DateUtils().getDaysBetween(
      this.startDate,
      this.endDate
    );

    if (billingTenureType === BillingRateTenureEnum.MONTHLY) {
      // const daysInMonth = new DateUtils().getDaysInMonthFromYYYYMMDD(
      //   this.endDate
      // );

      this.normalizedTenureInDays = daysUsed;
    }

    return this.normalizedTenureInDays;
  }

  /**
   * Returns a clean DTO for API submission
   */
  toCreateDto(): IBillingLineItemCreateDto {
    return {
      billId: this.billId,
      inventoryId: this.inventoryId,
      rateId: this.rateId,
      rateAmount: this.rateAmount,
      quantity: this.quantity,
      tenureValue: this.tenureValue,
      normalizedTenureInDays: this.normalizedTenureInDays,
      startDate: this.startDate,
      endDate: this.endDate,
      totalAmount: this.totalAmount,
      description: this.description,
    };
  }
}
