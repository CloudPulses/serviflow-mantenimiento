import type {
  LoginRequest,
  AuthResponse,
  RegisterRequest,
  RegisterResponse,
  Client,
  CreateClientRequest,
  UpdateClientRequest,
  Equipment,
  CreateEquipmentRequest,
  UpdateEquipmentRequest,
  RequestListItem,
  AssignRequestBody,
  DiscardRequestBody,
  CreateMaintenanceOrderRequest,
  MaintenanceOrder,
  CloseMaintenanceRequest,
  CloseMaintenanceResponse,
  DashboardStats,
  ErrorResponse,
} from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function getAuthToken(): string | null {
  return localStorage.getItem('authToken');
}

function setAuthToken(token: string) {
  localStorage.setItem('authToken', token);
}

function clearAuthToken() {
  localStorage.removeItem('authToken');
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(url, {
    ...options,
    headers,
  });
  if (!response.ok) {
    const error: ErrorResponse = await response.json().catch(() => ({ message: 'Unknown error', error: 'Unknown' }));
    throw new Error(error.message);
  }
  return response.json();
}

export const api = {
  auth: {
    login: (data: LoginRequest) => apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    register: (data: RegisterRequest) => apiRequest<RegisterResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },
  clients: {
    getAll: () => apiRequest<Client[]>('/clients'),
    getById: (id: number) => apiRequest<Client>(`/clients/${id}`),
    create: (data: CreateClientRequest) => apiRequest<Client>('/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id: number, data: UpdateClientRequest) => apiRequest<Client>(`/clients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id: number) => apiRequest<{ message: string }>(`/clients/${id}`, {
      method: 'DELETE',
    }),
  },
  equipments: {
    getAll: () => apiRequest<Equipment[]>('/equipments'),
    getById: (id: number) => apiRequest<Equipment>(`/equipments/${id}`),
    create: (data: CreateEquipmentRequest) => apiRequest<Equipment>('/equipments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id: number, data: UpdateEquipmentRequest) => apiRequest<Equipment>(`/equipments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id: number) => apiRequest<{ message: string }>(`/equipments/${id}`, {
      method: 'DELETE',
    }),
  },
  requests: {
    getAll: () => apiRequest<RequestListItem[]>('/requests'),
    assign: (id: number, data: AssignRequestBody) => apiRequest<{ message: string }>(`/requests/${id}/assign`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    discard: (id: number, data: DiscardRequestBody) => apiRequest<{ message: string }>(`/requests/${id}/discard`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },
  maintenances: {
    createOrder: (data: CreateMaintenanceOrderRequest) => apiRequest<MaintenanceOrder>('/maintenances/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    closeOrder: (id: number, data: CloseMaintenanceRequest) => apiRequest<CloseMaintenanceResponse>(`/maintenances/orders/${id}/close`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },
  dashboard: {
    getStats: () => apiRequest<DashboardStats>('/dashboard/stats'),
  },
};

export { setAuthToken, clearAuthToken, getAuthToken };