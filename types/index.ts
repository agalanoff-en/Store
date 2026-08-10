// Типы данных, соответствующие структуре таблиц в Supabase.
// Поля соответствуют API-схемам из docs/Storage Service Admin API.yaml

export type BoxStatus =
  | "available"
  | "reserved"
  | "rented"
  | "guest_visit"
  | "exit"
  | "overdue"
  | "blocked"
  | "unavailable";

export type DeviceType =
  | "access_device"
  | "lock"
  | "door"
  | "gate";

export type AccessDeviceType = "box" | "filial" | "unassigned";

export type UsageType = "rent" | "guest_visit";

export type PaymentType = "rent" | "deposit" | "refund";

export type PaymentMethod = "acquiring" | "bank_transfer";

export type ClientType = "individual" | "legal_entity";

export type VerificationStatus =
  | "not_verified"
  | "pending"
  | "verified"
  | "rejected";

export type TargetType = "box" | "filial";

export interface Filial {
  id: number;
  name: string;
  address: string;
  location: string;
  latitude: string;
  longitude: string;
  floors_count: number;
}

export interface Box {
  id: number;
  access_device_id: string;
  filial_id: number | null;
  name: string;
  number: string;
  floor: number;
  building: string;
  length: string;
  width: string;
  height: string;
  area: string;
  volume: string;
  monthly_price: string;
  is_locker: boolean;
  device_type: DeviceType;
  special_price: boolean;
  status: BoxStatus;
  is_occupied: boolean;
  created_at: string;
  updated_at: string;
}

export interface BoxWithRelations extends Box {
  filial?: Filial | null;
  active_ofert?: Ofert | null;
  indexations?: BoxIndexation[];
  access_device?: AccessDevice | null;
}

export interface UserProfileIndividual {
  last_name: string;
  first_name: string;
  patronymic?: string;
  birth_date?: string | null;
  passport_series_number?: string;
  passport_issued_date?: string | null;
  passport_department_code?: string;
  passport_issued_by?: string;
  verification_status?: VerificationStatus | null;
}

export interface UserProfileLegalEntity {
  organization_name: string;
  inn: string;
  kpp?: string;
  settlement_account?: string;
  bank_name?: string;
  bank_bic?: string;
  correspondent_account?: string;
}

export interface AdminUser {
  id: string;
  email: string | null;
  phone: string;
  client_type: ClientType | null;
  balance: string;
  is_active: boolean;
  is_staff: boolean;
  date_joined: string;
  profile: UserProfileIndividual | UserProfileLegalEntity | null;
}

export interface Ofert {
  id: number;
  user_id: string;
  box_id: number;
  usage_type: UsageType;
  number: string | null;
  start_date: string;
  end_date: string | null;
  next_charge_date: string | null;
  price: string | null;
  deposit: string | null;
  refund_amount: string | null;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
}

export interface Payment {
  id: number;
  number: string;
  ofert_id: number | null;
  created_at: string;
  amount: string;
  is_successful: boolean;
  payment_type: PaymentType;
  payment_method: PaymentMethod;
  bank_id: string;
  bank_status: string;
  employee_id: string | null;
}

export interface Tariff {
  id: number;
  filial_id: number;
  is_locker: boolean;
  area: string;
  monthly_price: string;
}

export interface AccessDevice {
  id: number;
  box_id: number | null;
  filial_id: number | null;
  access_device_id: string;
  manufacturer_number: string;
  device_type: DeviceType;
  battery_level: number | null;
  battery_updated_at: string | null;
  access_device_type: AccessDeviceType;
}

export interface AccessLog {
  id: number;
  target_type: TargetType;
  box_id: number | null;
  filial_id: number | null;
  user_id: string;
  accessed_at: string;
}

export interface BoxIndexation {
  id: number;
  box_id: number;
  indexation_date: string;
  percentage: string;
  is_applied: boolean;
  created_at: string;
}

export interface Paginated<T> {
  count: number;
  total_pages: number;
  current_page: number;
  page_size: number;
  items_on_page: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Локализованные подписи
export const BOX_STATUS_LABELS: Record<BoxStatus, string> = {
  available: "Свободен",
  reserved: "Забронирован",
  rented: "Арендован",
  guest_visit: "Гостевой визит",
  exit: "Выезд",
  overdue: "Просрочен",
  blocked: "Заблокирован",
  unavailable: "Недоступен",
};