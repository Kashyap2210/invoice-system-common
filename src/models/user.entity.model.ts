import { EntityList } from "../enums/entity-list.enum";
import { UserRolesEnum } from "../enums/user.role.enum";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IUserEntity } from "../interfaces/user.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { OrganizationModel } from "./organization.entity.model";

export class UserModel extends BaseEntityModel implements IUserEntity {
  id: number = 0;
  name: string = "";
  username: string = "";
  password: string = "";
  contactNo: string = "";
  emailId: string = "";
  organizationId: number = 0;
  emergencyContactName: string = "";
  emergencyContactNo: string = "";
  emergencyContactEmail: string = "";
  emergencyContactRelation: string = "";
  address: string = "";
  city: string = "";
  state: string = "";
  country: string = "";
  zipCode: string = "";
  aadharNo: string = "";
  aadharUrl?: string;
  panNo: string = "";
  panUrl?: string;
  role: UserRolesEnum = UserRolesEnum.STAFF;
  isResponsiblePerson: boolean = false;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  organization?: OrganizationModel;
  createdByUser?: UserModel;
  updatedByUser?: UserModel;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
    [EntityList.ORGANIZATION]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "organizationId", targetProperty: "organization" },
      ],
      searchProperty: "id",
      entity: EntityList.ORGANIZATION,
    },
    [EntityList.USER]: {
      relationType: RelationType.ONE,
      mappingProperties: [
        { sourceProperty: "createdBy", targetProperty: "createdByUser" },
        { sourceProperty: "updatedBy", targetProperty: "updatedByUser" },
      ],
      searchProperty: "id",
      entity: EntityList.USER,
    },
  };

  static populateFromEntity(entity: IUserEntity): UserModel {
    return Object.assign(new UserModel(), entity);
  }
}
