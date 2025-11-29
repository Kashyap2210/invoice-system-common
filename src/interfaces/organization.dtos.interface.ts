import { EntityList } from "../enums/entity-list.enum";
import { OrganizationActionEnum } from "../enums/organization.action.enum";
import {
  EntityType,
  IEntityCreateDto,
  IEntityFilterData,
  IEntityUpdateDto,
} from "../helpers/generics";

export type IOrganizationCreateDtoExclude = "status";

export interface IOrganizationCreateDto
  extends IEntityCreateDto<
    Omit<EntityType<EntityList.ORGANIZATION>, IOrganizationCreateDtoExclude>
  > {}

export interface IOrganizationUpdateDto
  extends IEntityUpdateDto<EntityType<EntityList.ORGANIZATION>> {
  action: OrganizationActionEnum;
}

export interface IOrganizationEntityFilterDto
  extends IEntityFilterData<EntityType<EntityList.ORGANIZATION>> {}
