import { BillingLineItemStatusEnum } from "../enums/billing-line-item-status.enum";
import { BillingRateTenureEnum } from "../enums/tenure.enum";
import { DateUtils } from "../helpers/date.utils";
import type { Nullable } from "../helpers/generics";
import { getDecimalNoUptoNPlaces } from "../helpers/helper.function.utils";
import { IBillingLineItemEntity } from "../interfaces/billing-line-item.entity.interface";

export class BillingLineItemEntityModel implements IBillingLineItemEntity {
  id: number = 0;
  billId: number = 0;
  inventoryId: number = 0;
  description: string = "";

  rateId?: Nullable<number>;
  rateAmount: number = 0;
  quantity: number = 0;

  tenureValue: number = 0;
  normalizedTenureInDays: number = 0;

  totalAmount: number = 0;
  startDate: string;
  endDate: string;

  status: BillingLineItemStatusEnum = BillingLineItemStatusEnum.ACTIVE;

  // audit fields
  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  constructor(entity: IBillingLineItemEntity) {
    Object.assign(this, entity);

    // 🔒 ensure canonical date format inside entity
    this.startDate = new DateUtils().formatDateYYYYMMDD(entity.startDate);
    this.endDate = new DateUtils().formatDateYYYYMMDD(entity.endDate);
  }

  private getDaysUsed(): number {
    if (!/^\d{8}$/.test(this.startDate) || !/^\d{8}$/.test(this.endDate)) {
      return 0;
    }

    return new DateUtils().getDaysBetween(this.startDate, this.endDate);
  }

  /**
   * Recomputes what the total amount SHOULD be and validates it
   * against the persisted totalAmount.
   *
   * This method NEVER mutates entity state.
   */
  validateTotalAmount(
    billingRateTenure: BillingRateTenureEnum,
    tolerance = 0.01,
  ): {
    isValid: boolean;
    expectedTotal: number;
    actualTotal: number;
    difference: number;
  } {
    if (!this.rateAmount || this.quantity <= 0) {
      return {
        isValid: this.totalAmount === 0,
        expectedTotal: 0,
        actualTotal: this.totalAmount,
        difference: this.totalAmount,
      };
    }

    let expectedTotal = 0;

    if (billingRateTenure === BillingRateTenureEnum.HOURLY) {
      expectedTotal = getDecimalNoUptoNPlaces(
        this.rateAmount * (this.tenureValue ?? 0) * this.quantity,
      );
    } else if (billingRateTenure === BillingRateTenureEnum.DAILY) {
      const daysUsed = this.getDaysUsed();
      expectedTotal = getDecimalNoUptoNPlaces(
        this.rateAmount * daysUsed * this.quantity,
      );
    } else {
      const daysUsed = this.getDaysUsed();
      if (daysUsed && /^\d{8}$/.test(this.endDate)) {
        const perDayRate = BillingLineItemEntityModel.calculatePerDayRateAmount(
          {
            rateAmount: this.rateAmount,
            billingRateTenure,
            endDate: this.endDate,
          },
        );
        expectedTotal = getDecimalNoUptoNPlaces(
          perDayRate * daysUsed * this.quantity,
        );
      }
    }

    const actualTotal = getDecimalNoUptoNPlaces(this.totalAmount);
    const difference = getDecimalNoUptoNPlaces(actualTotal - expectedTotal);

    return {
      isValid: Math.abs(difference) <= tolerance,
      expectedTotal,
      actualTotal,
      difference,
    };
  }

  /**
   * Shared per-day rate calculation used by both
   * create-models and entity-models.
   */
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
