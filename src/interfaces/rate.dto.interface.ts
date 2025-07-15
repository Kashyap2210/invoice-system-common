import { IEntityCreateDto, IEntityFilterData, IEntityUpdateDto } from '../helpers/generics';
import { IRateEntity } from './rate.entity.interface';

export interface IRateCreateDto extends IEntityCreateDto<IRateEntity> {}

export interface IRateUpdateDto extends IEntityUpdateDto<IRateEntity> {}

export interface IRateEntityFilterDto extends IEntityFilterData<IRateEntity> {}
