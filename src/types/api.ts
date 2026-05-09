export interface LoginRequest {
  tenantSlug: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    uuid: string;
    tenantId: number;
    roleId: number;
    name: string;
    email: string;
  };
}

export interface RegisterRequest {
  tenantSlug: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  roleId: number;
}

export interface RegisterResponse {
  id: number;
  uuid: string;
  tenantId: number;
  roleId: number;
  name: string;
  email: string;
  active: boolean;
}

export interface Client {
  id: number;
  uuid: string;
  tenantId: number;
  clientTypeId: number;
  statusId: number;
  displayName: string;
  notes?: string | null;
  active: boolean;
  createdByUserId?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientRequest {
  clientTypeId: number;
  statusId: number;
  displayName: string;
  notes?: string;
}

export interface UpdateClientRequest {
  clientTypeId?: number;
  statusId?: number;
  displayName?: string;
  notes?: string;
  active?: boolean;
}

export interface Equipment {
  id: number;
  uuid: string;
  tenantId: number;
  clientId: number;
  equipmentTypeId: number;
  currentStatusId: number;
  internalCode: string;
  brand?: string | null;
  model?: string | null;
  serialNumber?: string | null;
  active: boolean;
}

export interface CreateEquipmentRequest {
  clientId: number;
  equipmentTypeId: number;
  currentStatusId: number;
  internalCode: string;
  brand?: string;
  model?: string;
  serialNumber?: string;
}

export interface UpdateEquipmentRequest {
  currentStatusId?: number;
  brand?: string;
  model?: string;
  serialNumber?: string;
  active?: boolean;
}

export interface RequestListItem {
  id: number;
  uuid: string;
  consecutive: number;
  clientTypeName: string;
  companyName: string;
  email?: string | null;
  phone?: string | null;
  statusName: string;
  createdAt: string;
}

export interface AssignRequestBody {
  operatorUserId: number;
}

export interface DiscardRequestBody {
  reason: string;
}

export interface CreateMaintenanceOrderRequest {
  clientId: number;
  equipmentId?: number;
  addressId?: number;
  serviceId: number;
  scheduledDate: string;
  scheduledTime: string;
  assignedUserId: number;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  notes?: string;
}

export interface MaintenanceOrder {
  id: number;
  uuid: string;
  tenantId: number;
  clientId: number;
  equipmentId?: number | null;
  serviceId: number;
  scheduledDate: string;
  scheduledTime: string;
  assignedUserId: number;
  statusId: number;
  notes?: string | null;
}

export interface CloseMaintenanceRequest {
  diagnostic?: string;
  workDone: string;
  warrantyApplies?: boolean;
  warrantyDetails?: string | null;
  recommendations?: string;
}

export interface CloseMaintenanceResponse {
  id: number;
  uuid: string;
  orderId: number;
  orderUuid: string;
  clientName: string;
  equipmentReference?: string | null;
  diagnostic?: string | null;
  workDone: string;
  warrantyApplies: boolean;
  completedAt: string;
}

export interface DashboardStats {
  upcomingMaintenances: {
    id: number;
    uuid: string;
    scheduledDate: string;
    scheduledTime: string;
    clientName: string;
    serviceName: string;
    operatorName: string;
    statusName: string;
  }[];
}

export interface ErrorResponse {
  message: string;
  error: string;
}