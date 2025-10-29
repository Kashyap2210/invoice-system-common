import { OrganizationStatusEnum } from "../enums/organization.status.enum";
import { TemplateNameEnum } from "../enums/template.enum";
import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";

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
  templateName?: TemplateNameEnum;
  status: OrganizationStatusEnum;
  accountNumber: string;
  ifscCode: string;
  gstNumber?: string;
  tempPassword?: string | null;
}
