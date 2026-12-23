import { OrganizationStatusEnum } from "../enums/organization.status.enum";
import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";
import type { Nullable } from "../helpers/generics";

export interface IOrganizationEntity extends IAuditColumnEntity {
  id: number;
  name: string;
  responsiblePersonName: string;
  primaryContactNo: string;
  secondaryContactNo: string;
  email: string;
  address: string;
  city: string;
  zipcode: string;
  state: string;
  country: string;
  status: OrganizationStatusEnum;
  accountNumber: string;
  ifscCode: string;
  gstNumber?: string;
  tempPassword?: Nullable<string>;
}
