import { EntityList } from "../enums/entity-list.enum";
import {
  IModelRelationConfigMap,
  RelationType,
} from "../helpers/relation-config.utils";
import { IClientEntity } from "../interfaces/client.entity.interface";
import { BaseEntityModel } from "./base.entity.model";
import type { BillingModel } from "./billing.entity.model";
import type { OrganizationModel } from "./organization.entity.model";
import type { UserModel } from "./user.entity.model";

export class ClientModel extends BaseEntityModel implements IClientEntity {
  id: number = 0;
  name: string = "";
  organizationId: number = 0;
  referenceClientId?: number;
  primaryContactName: string = "";
  primaryContactNumber: string = "";
  primaryContactEmail: string = "";
  address: string = "";
  zipCode: string = "";
  city: string = "";
  state: string = "";
  country: string = "";

  createdOn: Date = new Date();
  updatedOn: Date = new Date();
  createdBy: number = 0;
  updatedBy: number = 0;

  organization?: OrganizationModel;
  billings?: BillingModel[];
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
    [EntityList.BILLING]: {
      relationType: RelationType.MANY,
      mappingProperties: [{ sourceProperty: "id", targetProperty: "billings" }],
      searchProperty: "clientId",
      entity: EntityList.BILLING,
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

  static populateFromEntity(entity: IClientEntity): ClientModel {
    return Object.assign(new ClientModel(), entity);
  }
}
