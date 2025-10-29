import { IOrganizationSearchResponse } from "./organization.response.interface";
import { IUserEntity } from "./user.entity.interface";

export interface ILoginResponse {
  currentUser?: IUserEntity;
  accessToken?: string; //<-- optional in case organization is nto approved
  organizationDetails?: IOrganizationSearchResponse;
}
