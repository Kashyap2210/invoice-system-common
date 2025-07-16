import { IUserEntity } from "./user.entity.interface";

export interface ILoginResponse {
  currentUser: IUserEntity;
  accessToken: string;
}
