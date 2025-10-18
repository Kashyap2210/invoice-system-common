import {
  IEntityCreateDto,
  IEntityFilterData,
  IEntityUpdateDto,
} from "../helpers/generics";
import { IUserEntity } from "./user.entity.interface";

export type IUserDtoExclude = "organizationId";
export type IUserDtoInclude = "aadharFile" | "panFile";

export interface IUserCreateDto
  extends Omit<IEntityCreateDto<IUserEntity>, IUserDtoExclude> {
  aadharFile?: any;
  panFile?: any;
}

export interface IUserUpdateDto
  extends Omit<IEntityUpdateDto<IUserEntity>, IUserDtoExclude> {
  aadharFile?: any;
  panFile?: any;
}

export interface IUserEntityFilterDto extends IEntityFilterData<IUserEntity> {}
