import { IOrganizationEntity } from "./organization.entity.interface";
import { IUserEntity } from "./user.entity.interface";

export interface IOrganizationSearchResponse extends IOrganizationEntity {
  users: IUserEntity[];
}
