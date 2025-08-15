import {
  IEntityCreateDto,
  IEntityFilterData,
  IEntityUpdateDto,
} from "../helpers/generics";
import { IUserEntity } from "./user.entity.interface";

export type IUserCreateDtoExclude = "organizationId";

export interface IUserCreateDto
  extends Omit<IEntityCreateDto<IUserEntity>, IUserCreateDtoExclude> {}

export interface IUserUpdateDto extends IEntityUpdateDto<IUserEntity> {}

export interface IUserEntityFilterDto extends IEntityFilterData<IUserEntity> {}
