import { IAuditColumnEntity } from "../helpers/audit-column.entity.interface";

export interface ICategoryEntity extends IAuditColumnEntity {
  id: number;
  name: string; // e.g., "Office Furniture", "Appliance"
  organizationId: number; // Optional if categories are global
  description?: string;
}
