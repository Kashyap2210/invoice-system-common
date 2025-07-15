import { IOrganizationEntity } from './organization.entity.interface';
import { OrganizationActionEnum } from '../enums/organization.action.enum';
import { IEntityFilterData } from '../helpers/generics';

export interface IOrganizationCreateDto extends Partial<IOrganizationEntity> {}

export interface IOrganizationUpdateDto extends Partial<IOrganizationEntity> {
  action: OrganizationActionEnum;
}

export interface IOrganizationEntityFilterDto
  extends IEntityFilterData<IOrganizationEntity> {}
