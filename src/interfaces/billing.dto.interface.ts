import { IEntityCreateDto, IEntityFilterData, IEntityUpdateDto } from "../helpers/generics";
import { IBillingEntity } from "./billing.entity.interface";

export type IBillingCreateDtoExclude = 'status' | 'netBillingAmount';

export interface IBillingCreateDto
  extends Omit<IEntityCreateDto<IBillingEntity>, IBillingCreateDtoExclude> {}

export interface IBillingUpdateDto extends IEntityUpdateDto<IBillingEntity> {}

export interface IBillingEntityFilterDto
  extends IEntityFilterData<IBillingEntity> {}
