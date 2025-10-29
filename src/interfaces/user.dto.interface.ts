import {
  IEntityCreateDto,
  IEntityFilterData,
  IEntityUpdateDto,
} from "../helpers/generics";
import { IUserEntity } from "./user.entity.interface";

export type IUserDtoInclude = "aadharFile" | "panFile";

export interface IUserCreateDto extends IEntityCreateDto<IUserEntity> {
  aadharFile?: any;
  panFile?: any;
}

export interface IUserUpdateDto extends IEntityUpdateDto<IUserEntity> {
  aadharFile?: any;
  panFile?: any;
}

export interface IUserEntityFilterDto extends IEntityFilterData<IUserEntity> {}
