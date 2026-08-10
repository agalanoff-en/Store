-- =============================================================
-- Миграция 0002: Seed-данные для демонстрации интерфейса
-- =============================================================

-- ---------- ФИЛИАЛЫ ----------
insert into public.filials (id, name, address, location, latitude, longitude, floors_count) values
  (1, 'Филиал в центре', 'г. Москва, ул. Примерная, д. 10', 'Центральный район', '55.755826', '37.617300', 3),
  (2, 'Северный филиал', 'г. Москва, ул. Северная, д. 5', 'Северный район', '55.857826', '37.627300', 2),
  (3, 'Филиал Юг', 'г. Москва, ул. Южная, д. 20', 'Южный район', '55.655826', '37.607300', 4)
on conflict (id) do nothing;

-- ---------- БОКСЫ (первый этаж корпуса А филиала 1) ----------
insert into public.boxes (id, access_device_id, filial_id, name, number, floor, building, length, width, height, area, volume, monthly_price, is_locker, device_type, special_price, status, is_occupied) values
  (1,  'BOX-101', 1, 'Бокс 101', '101', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'rented', true),
  (2,  'BOX-102', 1, 'Локер 102', '102', 1, 'А', 0.5, 0.5, 0.5, 0.3, 0.1, 1000.00, true, 'access_device', true, 'rented', true),
  (3,  'BOX-103', 1, 'Бокс 103', '103', 1, 'А', 3.0, 2.0, 2.5, 6.0, 15.0, 7000.00, false, 'access_device', false, 'available', false),
  (4,  'BOX-104', 1, 'Бокс 104', '104', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'reserved', false),
  (5,  'BOX-105', 1, 'Бокс 105', '105', 1, 'А', 4.0, 2.5, 3.0, 10.0, 30.0, 10000.00, false, 'access_device', false, 'overdue', true),
  (6,  'BOX-106', 1, 'Бокс 106', '106', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'blocked', false),
  (7,  'BOX-107', 1, 'Локер 107', '107', 1, 'А', 0.5, 0.5, 0.5, 0.3, 0.1, 1000.00, true, 'access_device', false, 'available', false),
  (8,  'BOX-108', 1, 'Бокс 108', '108', 1, 'А', 3.0, 2.0, 2.5, 6.0, 15.0, 7000.00, false, 'access_device', false, 'guest_visit', true),
  (9,  'BOX-109', 1, 'Бокс 109', '109', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'available', false),
  (10, 'BOX-110', 1, 'Бокс 110', '110', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'rented', true),
  (11, 'BOX-111', 1, 'Бокс 111', '111', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'exit', true),
  (12, 'BOX-112', 1, 'Бокс 112', '112', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'unavailable', false),
  (13, 'BOX-113', 1, 'Бокс 113', '113', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'available', false),
  (14, 'BOX-114', 1, 'Бокс 114', '114', 1, 'А', 3.0, 2.0, 2.5, 6.0, 15.0, 7000.00, false, 'access_device', false, 'rented', true),
  (15, 'BOX-115', 1, 'Бокс 115', '115', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'available', false),
  (16, 'BOX-116', 1, 'Бокс 116', '116', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'reserved', false),
  (17, 'BOX-117', 1, 'Бокс 117', '117', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'available', false),
  (18, 'BOX-118', 1, 'Локер 118', '118', 1, 'А', 0.5, 0.5, 0.5, 0.3, 0.1, 1000.00, true, 'access_device', false, 'available', false),
  (19, 'BOX-119', 1, 'Бокс 119', '119', 1, 'А', 4.0, 2.5, 3.0, 10.0, 30.0, 10000.00, false, 'access_device', false, 'rented', true),
  (20, 'BOX-120', 1, 'Бокс 120', '120', 1, 'А', 2.0, 1.5, 2.5, 3.0, 7.5, 5000.00, false, 'access_device', false, 'available', false)
on conflict (id) do nothing;

-- ---------- ДВЕРИ И ВОРОТА ФИЛИАЛОВ ----------
insert into public.access_devices (id, box_id, filial_id, access_device_id, manufacturer_number, device_type, battery_level, battery_updated_at, access_device_type) values
  (1, null, 1, 'ACCESS-DEVICE-002', 'MFR-DOOR-001', 'door', 80, '2026-07-27T10:00:00Z', 'filial'),
  (2, null, 1, 'ACCESS-DEVICE-003', 'MFR-GATE-001', 'gate', null, null, 'filial'),
  (3, null, 2, 'ACCESS-DEVICE-004', 'MFR-DOOR-002', 'door', 60, '2026-07-20T10:00:00Z', 'filial'),
  (4, null, null, 'ACCESS-DEVICE-005', 'MFR-UNASSIGNED-01', 'lock', null, null, 'unassigned')
on conflict (id) do nothing;

-- ---------- ТАРИФЫ ----------
insert into public.tariffs (id, filial_id, is_locker, area, monthly_price) values
  (1, 1, false, 3.50, 5000.00),
  (2, 1, true, 0.50, 1000.00),
  (3, 2, false, 3.50, 4800.00),
  (4, 3, false, 6.00, 7200.00)
on conflict (id) do nothing;

-- ---------- ИНДЕКСАЦИИ ----------
insert into public.box_indexations (id, box_id, indexation_date, percentage, is_applied) values
  (1, 1, '2026-08-01', 10.0, true),
  (2, 1, '2026-09-01', 7.5, false),
  (3, 5, '2026-08-15', 12.5, false)
on conflict (id) do nothing;

-- ---------- ЛОГИ ДОСТУПА ----------
-- user_id оставлен NULL, т.к. ссылается на auth.users, который управляется Supabase Auth
-- и не может быть наполнен обычным INSERT в миграции.
insert into public.access_logs (id, target_type, box_id, filial_id, user_id, accessed_at) values
  (1, 'box', 1, null, null, '2026-07-27T12:30:00Z'),
  (2, 'filial', null, 1, null, '2026-07-27T12:15:00Z'),
  (3, 'box', 5, null, null, '2026-07-26T09:05:00Z'),
  (4, 'box', 8, null, null, '2026-07-25T18:40:00Z')
on conflict (id) do nothing;