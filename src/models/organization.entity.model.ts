import { EntityList } from "../enums/entity-list.enum";
import { OrganizationStatusEnum } from "../enums/organization.status.enum";
import { Nullable } from "../helpers/generics";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IOrganizationEntity } from "../interfaces/organization.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { UserModel } from "./user.entity.model";

export class OrganizationModel
  extends BaseEntityModel
  implements IOrganizationEntity
{
  id: number = 0;
  name: string = "";
  responsiblePersonName: string = "";
  primaryContactNo: string = "";
  secondaryContactNo: string = "";
  email: string = "";
  address: string = "";
  city: string = "";
  zipcode: string = "";
  state: string = "";
  country: string = "";
  status: OrganizationStatusEnum = OrganizationStatusEnum.PENDING;
  accountNumber: string = "";
  ifscCode: string = "";
  gstNumber?: string;
  tempPassword?: Nullable<string>;
  createdByUser?: UserModel;
  updatedByUser?: UserModel;

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  protected constructor() {
    super();
  }

  static relations: IModelRelationConfigMap = {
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

  static populateFromEntity(entity: IOrganizationEntity): OrganizationModel {
    return Object.assign(new OrganizationModel(), entity);
  }
}
