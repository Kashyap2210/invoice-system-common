import { BillingActionEnum } from "../enums/billing.action.enum";
import {
  IEntityCreateDto,
  IEntityFilterData,
  IEntityUpdateDto,
} from "../helpers/generics";
import {
  IBillingLineItemCreateDto,
  IBillingLineItemUpdateDto,
} from "./billing-line-item.dto.interface";
import { IBillingEntity } from "./billing.entity.interface";

export type IBillingCreateDtoExclude = "status" | "netBillingAmount";

export interface IBillingCreateDto
  extends Omit<IEntityCreateDto<IBillingEntity>, IBillingCreateDtoExclude> {}

export interface IBillingCreateDtoV2 extends IBillingCreateDto {
  lineItems: IBillingLineItemCreateDto[];
}

export interface IBillingUpdateDto extends IEntityUpdateDto<IBillingEntity> {
  action: BillingActionEnum;
  lineItems?: IBillingLineItemUpdateDto[];
}

export interface IBillingEntityFilterDto
  extends IEntityFilterData<IBillingEntity> {}
