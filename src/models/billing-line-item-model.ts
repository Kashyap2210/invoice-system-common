import { BillingRateTenureEnum } from "../enums/tenure.enum";
import { DateUtils } from "../helpers/date.utils";
import type { Nullable } from "../helpers/generics";
import { getDecimalNoUptoNPlaces } from "../helpers/helper.function.utils";
import { IBillingLineItemCreateDto } from "../interfaces/billing-line-item.dto.interface";

export class BillingLineItemCreateModel implements IBillingLineItemCreateDto {
  billId: number;
  inventoryId: number;

  rateId?: Nullable<number>;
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
    this.startDate = new DateUtils().formatDateYYYYMMDD(dto.startDate);
    this.endDate = new DateUtils().formatDateYYYYMMDD(dto.endDate);

    this.totalAmount = dto.totalAmount;
    this.description = dto.description;
  }

  private getDaysUsed(): number {
    if (!/^\d{8}$/.test(this.startDate) || !/^\d{8}$/.test(this.endDate)) {
      return 0;
    }

    return new DateUtils().getDaysBetween(this.startDate, this.endDate);
  }

  calculateTotalAmount(billingTenureType?: BillingRateTenureEnum): number {
    if (!this.rateAmount || this.quantity <= 0) {
      this.totalAmount = 0;
      return 0;
    }

    if (billingTenureType === BillingRateTenureEnum.HOURLY) {
      this.totalAmount = getDecimalNoUptoNPlaces(
        this.rateAmount * (this.tenureValue ?? 0) * this.quantity,
      );
      return this.totalAmount;
    }

    if (billingTenureType === BillingRateTenureEnum.DAILY) {
      const numberOfDays = this.getDaysUsed();
      this.totalAmount = getDecimalNoUptoNPlaces(
        this.rateAmount * numberOfDays * this.quantity,
      );
      return this.totalAmount;
    }

    const numberOfDays = this.getDaysUsed();
    if (!numberOfDays || !/^\d{8}$/.test(this.endDate)) {
      this.totalAmount = 0;
      return 0;
    }

    const noOfDaysInMonth = new DateUtils().getDaysInMonthFromYYYYMMDD(
      this.endDate,
    );
    const ratePerDay = getDecimalNoUptoNPlaces(
      this.rateAmount / noOfDaysInMonth,
    );
    this.totalAmount = getDecimalNoUptoNPlaces(
      numberOfDays * ratePerDay * this.quantity,
    );
    return this.totalAmount;
  }

  calculateTenureValue(billingTenureType: BillingRateTenureEnum): number {
    if (billingTenureType === BillingRateTenureEnum.HOURLY) {
      this.normalizedTenureInDays = this.tenureValue ?? 0;
      return this.tenureValue ?? 0;
    }

    const daysUsed = this.getDaysUsed();

    if (billingTenureType === BillingRateTenureEnum.MONTHLY) {
      this.normalizedTenureInDays = daysUsed;
      return this.normalizedTenureInDays;
    }

    if (billingTenureType === BillingRateTenureEnum.DAILY) {
      this.tenureValue = daysUsed;
      this.normalizedTenureInDays = daysUsed;
      return this.tenureValue;
    }

    this.normalizedTenureInDays = daysUsed;
    return this.normalizedTenureInDays;
  }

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

  static calculatePerDayRateAmount(params: {
    rateAmount: number;
    billingRateTenure: BillingRateTenureEnum;
    endDate: string;
  }): number {
    const { rateAmount, billingRateTenure, endDate } = params;

    if (!rateAmount) return 0;

    switch (billingRateTenure) {
      case BillingRateTenureEnum.DAILY:
        return getDecimalNoUptoNPlaces(rateAmount);

      case BillingRateTenureEnum.MONTHLY: {
        const daysInMonth = new DateUtils().getDaysInMonthFromYYYYMMDD(endDate);
        return getDecimalNoUptoNPlaces(rateAmount / daysInMonth);
      }

      case BillingRateTenureEnum.HOURLY:
        return 0;

      default:
        throw new Error(`Unsupported billing tenure: ${billingRateTenure}`);
    }
  }
}
