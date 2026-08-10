// Мок-данные для локальной разработки, когда ключи Supabase не настроены.
import type {
  Box,
  Filial,
  Paginated,
  Ofert,
  Payment,
  Tariff,
  AccessDevice,
  AccessLog,
  BoxIndexation,
  AdminUser,
} from "@/types";

export const mockFilials: Filial[] = [
  { id: 1, name: "Филиал в центре", address: "г. Москва, ул. Примерная, д. 10", location: "Центральный район", latitude: "55.755826", longitude: "37.617300", floors_count: 3 },
  { id: 2, name: "Северный филиал", address: "г. Москва, ул. Северная, д. 5", location: "Северный район", latitude: "55.857826", longitude: "37.627300", floors_count: 2 },
  { id: 3, name: "Филиал Юг", address: "г. Москва, ул. Южная, д. 20", location: "Южный район", latitude: "55.655826", longitude: "37.607300", floors_count: 4 },
];

export const mockBoxes: Box[] = [
  { id: 1, access_device_id: "BOX-101", filial_id: 1, name: "Бокс 101", number: "101", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "rented", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 2, access_device_id: "BOX-102", filial_id: 1, name: "Локер 102", number: "102", floor: 1, building: "А", length: "0.5", width: "0.5", height: "0.5", area: "0.3", volume: "0.1", monthly_price: "1000.00", is_locker: true, device_type: "access_device", special_price: true, status: "rented", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 3, access_device_id: "BOX-103", filial_id: 1, name: "Бокс 103", number: "103", floor: 1, building: "А", length: "3.0", width: "2.0", height: "2.5", area: "6.0", volume: "15.0", monthly_price: "7000.00", is_locker: false, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 4, access_device_id: "BOX-104", filial_id: 1, name: "Бокс 104", number: "104", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "reserved", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 5, access_device_id: "BOX-105", filial_id: 1, name: "Бокс 105", number: "105", floor: 1, building: "А", length: "4.0", width: "2.5", height: "3.0", area: "10.0", volume: "30.0", monthly_price: "10000.00", is_locker: false, device_type: "access_device", special_price: false, status: "overdue", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 6, access_device_id: "BOX-106", filial_id: 1, name: "Бокс 106", number: "106", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "blocked", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 7, access_device_id: "BOX-107", filial_id: 1, name: "Локер 107", number: "107", floor: 1, building: "А", length: "0.5", width: "0.5", height: "0.5", area: "0.3", volume: "0.1", monthly_price: "1000.00", is_locker: true, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 8, access_device_id: "BOX-108", filial_id: 1, name: "Бокс 108", number: "108", floor: 1, building: "А", length: "3.0", width: "2.0", height: "2.5", area: "6.0", volume: "15.0", monthly_price: "7000.00", is_locker: false, device_type: "access_device", special_price: false, status: "guest_visit", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 9, access_device_id: "BOX-109", filial_id: 1, name: "Бокс 109", number: "109", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 10, access_device_id: "BOX-110", filial_id: 1, name: "Бокс 110", number: "110", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "rented", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 11, access_device_id: "BOX-111", filial_id: 1, name: "Бокс 111", number: "111", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "exit", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 12, access_device_id: "BOX-112", filial_id: 1, name: "Бокс 112", number: "112", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "unavailable", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 13, access_device_id: "BOX-113", filial_id: 1, name: "Бокс 113", number: "113", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 14, access_device_id: "BOX-114", filial_id: 1, name: "Бокс 114", number: "114", floor: 1, building: "А", length: "3.0", width: "2.0", height: "2.5", area: "6.0", volume: "15.0", monthly_price: "7000.00", is_locker: false, device_type: "access_device", special_price: false, status: "rented", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 15, access_device_id: "BOX-115", filial_id: 1, name: "Бокс 115", number: "115", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 16, access_device_id: "BOX-116", filial_id: 1, name: "Бокс 116", number: "116", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "reserved", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 17, access_device_id: "BOX-117", filial_id: 1, name: "Бокс 117", number: "117", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 18, access_device_id: "BOX-118", filial_id: 1, name: "Локер 118", number: "118", floor: 1, building: "А", length: "0.5", width: "0.5", height: "0.5", area: "0.3", volume: "0.1", monthly_price: "1000.00", is_locker: true, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 19, access_device_id: "BOX-119", filial_id: 1, name: "Бокс 119", number: "119", floor: 1, building: "А", length: "4.0", width: "2.5", height: "3.0", area: "10.0", volume: "30.0", monthly_price: "10000.00", is_locker: false, device_type: "access_device", special_price: false, status: "rented", is_occupied: true, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
  { id: 20, access_device_id: "BOX-120", filial_id: 1, name: "Бокс 120", number: "120", floor: 1, building: "А", length: "2.0", width: "1.5", height: "2.5", area: "3.0", volume: "7.5", monthly_price: "5000.00", is_locker: false, device_type: "access_device", special_price: false, status: "available", is_occupied: false, created_at: "2026-07-01T10:00:00Z", updated_at: "2026-07-27T10:00:00Z" },
];

export const mockOferts: Ofert[] = [
  { id: 1, user_id: "u1", box_id: 1, usage_type: "rent", number: "OF-000123", start_date: "2026-07-01T10:00:00Z", end_date: null, next_charge_date: "2026-08-01", price: "5000.00", deposit: "3000.00", refund_amount: null, is_active: true, created_by: "admin", created_at: "2026-07-01T10:00:00Z" },
  { id: 2, user_id: "u1", box_id: 2, usage_type: "guest_visit", number: "", start_date: "2026-07-27T10:00:00Z", end_date: "2026-07-27T18:00:00Z", next_charge_date: null, price: null, deposit: null, refund_amount: null, is_active: true, created_by: "admin", created_at: "2026-07-27T10:00:00Z" },
  { id: 3, user_id: "u2", box_id: 5, usage_type: "rent", number: "OF-000124", start_date: "2026-06-15T10:00:00Z", end_date: null, next_charge_date: "2026-07-15", price: "10000.00", deposit: "5000.00", refund_amount: null, is_active: true, created_by: "admin", created_at: "2026-06-15T10:00:00Z" },
  { id: 4, user_id: "u3", box_id: 10, usage_type: "rent", number: "OF-000125", start_date: "2026-07-20T10:00:00Z", end_date: null, next_charge_date: "2026-08-20", price: "5000.00", deposit: "3000.00", refund_amount: null, is_active: true, created_by: "admin", created_at: "2026-07-20T10:00:00Z" },
];

export const mockPayments: Payment[] = [
  { id: 1, number: "PAY-000123", ofert_id: 1, created_at: "2026-07-01T10:05:00Z", amount: "5000.00", is_successful: true, payment_type: "rent", payment_method: "acquiring", bank_id: "payment_123456", bank_status: "succeeded", employee_id: "admin" },
  { id: 2, number: "PAY-000124", ofert_id: 2, created_at: "2026-07-27T10:10:00Z", amount: "1000.00", is_successful: true, payment_type: "deposit", payment_method: "acquiring", bank_id: "payment_123457", bank_status: "succeeded", employee_id: "admin" },
  { id: 3, number: "PAY-000125", ofert_id: 3, created_at: "2026-06-15T10:05:00Z", amount: "10000.00", is_successful: true, payment_type: "rent", payment_method: "acquiring", bank_id: "payment_123458", bank_status: "succeeded", employee_id: "admin" },
  { id: 4, number: "PAY-000126", ofert_id: null, created_at: "2026-07-28T09:00:00Z", amount: "5000.00", is_successful: false, payment_type: "refund", payment_method: "bank_transfer", bank_id: "", bank_status: "", employee_id: "admin" },
];

export const mockTariffs: Tariff[] = [
  { id: 1, filial_id: 1, is_locker: false, area: "3.50", monthly_price: "5000.00" },
  { id: 2, filial_id: 1, is_locker: true, area: "0.50", monthly_price: "1000.00" },
  { id: 3, filial_id: 2, is_locker: false, area: "3.50", monthly_price: "4800.00" },
  { id: 4, filial_id: 3, is_locker: false, area: "6.00", monthly_price: "7200.00" },
];

export const mockAccessDevices: AccessDevice[] = [
  { id: 1, box_id: 1, filial_id: null, access_device_id: "ACCESS-DEVICE-001", manufacturer_number: "MFR-12345", device_type: "lock", battery_level: 95, battery_updated_at: "2026-07-27T10:00:00Z", access_device_type: "box" },
  { id: 2, box_id: null, filial_id: 1, access_device_id: "ACCESS-DEVICE-002", manufacturer_number: "MFR-DOOR-001", device_type: "door", battery_level: 80, battery_updated_at: "2026-07-27T10:00:00Z", access_device_type: "filial" },
  { id: 3, box_id: null, filial_id: 1, access_device_id: "ACCESS-DEVICE-003", manufacturer_number: "MFR-GATE-001", device_type: "gate", battery_level: null, battery_updated_at: null, access_device_type: "filial" },
  { id: 4, box_id: null, filial_id: null, access_device_id: "ACCESS-DEVICE-005", manufacturer_number: "MFR-UNASSIGNED-01", device_type: "lock", battery_level: null, battery_updated_at: null, access_device_type: "unassigned" },
];

export const mockAccessLogs: AccessLog[] = [
  { id: 1, target_type: "box", box_id: 1, filial_id: null, user_id: "u1", accessed_at: "2026-07-27T12:30:00Z" },
  { id: 2, target_type: "filial", box_id: null, filial_id: 1, user_id: "u1", accessed_at: "2026-07-27T12:15:00Z" },
  { id: 3, target_type: "box", box_id: 5, filial_id: null, user_id: "u2", accessed_at: "2026-07-26T09:05:00Z" },
  { id: 4, target_type: "box", box_id: 8, filial_id: null, user_id: "u1", accessed_at: "2026-07-25T18:40:00Z" },
];

export const mockIndexations: BoxIndexation[] = [
  { id: 1, box_id: 1, indexation_date: "2026-08-01", percentage: "10.0", is_applied: true, created_at: "2026-07-01T10:00:00Z" },
  { id: 2, box_id: 1, indexation_date: "2026-09-01", percentage: "7.5", is_applied: false, created_at: "2026-07-01T10:00:00Z" },
  { id: 3, box_id: 5, indexation_date: "2026-08-15", percentage: "12.5", is_applied: false, created_at: "2026-07-01T10:00:00Z" },
];

export const mockUsers: AdminUser[] = [
  { id: "u1", email: "ivan@example.com", phone: "79990000000", client_type: "individual", balance: "1500.00", is_active: true, is_staff: false, date_joined: "2026-07-27T10:00:00Z", profile: { last_name: "Иванов", first_name: "Иван", patronymic: "Иванович", verification_status: "verified" } },
  { id: "u2", email: "company@example.com", phone: "79991112233", client_type: "legal_entity", balance: "15000.00", is_active: true, is_staff: false, date_joined: "2026-07-27T11:00:00Z", profile: { organization_name: "ООО «Май Гад»", inn: "1234567890" } },
  { id: "u3", email: "petr@example.com", phone: "79990000002", client_type: "individual", balance: "0.00", is_active: true, is_staff: false, date_joined: "2026-07-27T12:00:00Z", profile: null },
];

// Утилита пагинации для мок-данных
export function paginate<T>(items: T[], page: number, pageSize = 9): Paginated<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const results = items.slice(start, start + pageSize);
  return {
    count: total,
    total_pages: totalPages,
    current_page: page,
    page_size: pageSize,
    items_on_page: results.length,
    next: page < totalPages ? `?page=${page + 1}` : null,
    previous: page > 1 ? `?page=${page - 1}` : null,
    results,
  };
}