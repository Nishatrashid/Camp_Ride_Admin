-- CampRide Demo Database
-- Metropolitan University, Sylhet
create extension if not exists pgcrypto;

create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  role text default 'Admin',
  status text default 'Active',
  created_at timestamptz default now()
);

create table if not exists passengers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  phone text,
  student_id text unique,
  university text default 'Metropolitan University',
  department text,
  pickup_location text,
  total_rides integer default 0,
  status text default 'Active',
  created_at timestamptz default now()
);

create table if not exists drivers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  phone text,
  license_number text unique,
  vehicle_type text,
  vehicle_model text,
  vehicle_number text,
  rating numeric(2,1) default 0,
  total_rides integer default 0,
  status text default 'Pending',
  area text default 'Sylhet',
  created_at timestamptz default now()
);

create table if not exists rides (
  id uuid primary key default gen_random_uuid(),
  passenger_id uuid references passengers(id) on delete set null,
  driver_id uuid references drivers(id) on delete set null,
  pickup_location text not null,
  destination text not null,
  distance_km numeric(6,2),
  fare numeric(10,2),
  payment_status text default 'Pending',
  status text default 'Searching',
  requested_at timestamptz default now(),
  completed_at timestamptz
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  ride_id uuid references rides(id) on delete set null,
  passenger_id uuid references passengers(id) on delete set null,
  amount numeric(10,2) not null,
  payment_method text default 'Cash',
  transaction_id text,
  status text default 'Pending',
  paid_at timestamptz default now()
);

create table if not exists complaints (
  id uuid primary key default gen_random_uuid(),
  passenger_id uuid references passengers(id) on delete set null,
  driver_id uuid references drivers(id) on delete set null,
  ride_id uuid references rides(id) on delete set null,
  subject text not null,
  description text,
  priority text default 'Medium',
  status text default 'Open',
  created_at timestamptz default now(),
  resolved_at timestamptz
);

insert into admins(name,email,role,status)
values ('CampRide Admin','admin@campride.com','Super Admin','Active')
on conflict(email) do nothing;

insert into passengers(name,email,phone,student_id,department,pickup_location,total_rides,status)
values
('Rahim Ahmed','rahim@student.demo','01711000001','MU-2026-001','CSE','Bateshwar',18,'Active'),
('Sadia Islam','sadia@student.demo','01711000002','MU-2026-002','BBA','Shahjalal Upashahar',27,'Active'),
('Tanvir Hasan','tanvir@student.demo','01711000003','MU-2026-003','SWE','Amberkhana',34,'Active'),
('Nusrat Jahan','nusrat@student.demo','01711000004','MU-2026-004','English','Zindabazar',12,'Active')
on conflict(student_id) do nothing;

insert into drivers(name,email,phone,license_number,vehicle_type,vehicle_model,vehicle_number,rating,total_rides,status,area)
values
('Arif Hasan','arif@campride.demo','01811000001','SYL-DL-10001','Car','Toyota Axio','SYL-11-1234',4.9,245,'Approved','Sylhet'),
('Sabbir Ahmed','sabbir@campride.demo','01811000002','SYL-DL-10002','Car','Honda Grace','SYL-12-5678',4.8,187,'Approved','Sylhet'),
('Nayeem Rahman','nayeem@campride.demo','01811000003','SYL-DL-10003','Car','Toyota Premio','SYL-13-9012',4.7,156,'Approved','Sylhet'),
('Imran Hossain','imran@campride.demo','01811000004','SYL-DL-10004','Car','Nissan Bluebird','SYL-14-3344',4.5,76,'Pending','Sylhet')
on conflict(license_number) do nothing;

insert into rides(passenger_id,driver_id,pickup_location,destination,distance_km,fare,payment_status,status)
select p.id,d.id,'Bateshwar','Metropolitan University',6.0,180,'Paid','Completed'
from passengers p, drivers d where p.student_id='MU-2026-001' and d.license_number='SYL-DL-10001'
and not exists (select 1 from rides where pickup_location='Bateshwar' and fare=180);

insert into rides(passenger_id,driver_id,pickup_location,destination,distance_km,fare,payment_status,status)
select p.id,d.id,'Shahjalal Upashahar','Metropolitan University',8.1,220,'Paid','Completed'
from passengers p, drivers d where p.student_id='MU-2026-002' and d.license_number='SYL-DL-10002'
and not exists (select 1 from rides where pickup_location='Shahjalal Upashahar' and fare=220);

insert into rides(passenger_id,driver_id,pickup_location,destination,distance_km,fare,payment_status,status)
select p.id,d.id,'Amberkhana','Metropolitan University',5.2,150,'Pending','Ongoing'
from passengers p, drivers d where p.student_id='MU-2026-003' and d.license_number='SYL-DL-10003'
and not exists (select 1 from rides where pickup_location='Amberkhana' and fare=150);

insert into payments(ride_id,passenger_id,amount,payment_method,transaction_id,status)
select r.id,r.passenger_id,r.fare,'bKash','BK-DEMO-001','Completed'
from rides r where r.pickup_location='Bateshwar'
and not exists(select 1 from payments where transaction_id='BK-DEMO-001');

insert into payments(ride_id,passenger_id,amount,payment_method,transaction_id,status)
select r.id,r.passenger_id,r.fare,'Nagad','NG-DEMO-002','Completed'
from rides r where r.pickup_location='Shahjalal Upashahar'
and not exists(select 1 from payments where transaction_id='NG-DEMO-002');

insert into complaints(passenger_id,subject,description,priority,status)
select p.id,'Driver arrived late','Driver arrived around 15 minutes late.','Medium','Open'
from passengers p where p.student_id='MU-2026-001'
and not exists(select 1 from complaints where subject='Driver arrived late');

insert into complaints(passenger_id,subject,description,priority,status)
select p.id,'Fare issue','Fare was higher than expected.','High','Open'
from passengers p where p.student_id='MU-2026-004'
and not exists(select 1 from complaints where subject='Fare issue');

-- Demo-only RLS policy.
-- For a classroom project this permits anon authenticated browsing/modifying.
-- Tighten these policies before any real deployment.
alter table admins enable row level security;
alter table passengers enable row level security;
alter table drivers enable row level security;
alter table rides enable row level security;
alter table payments enable row level security;
alter table complaints enable row level security;

drop policy if exists "demo admins" on admins;
drop policy if exists "demo passengers" on passengers;
drop policy if exists "demo drivers" on drivers;
drop policy if exists "demo rides" on rides;
drop policy if exists "demo payments" on payments;
drop policy if exists "demo complaints" on complaints;

create policy "demo admins" on admins for all using (true) with check (true);
create policy "demo passengers" on passengers for all using (true) with check (true);
create policy "demo drivers" on drivers for all using (true) with check (true);
create policy "demo rides" on rides for all using (true) with check (true);
create policy "demo payments" on payments for all using (true) with check (true);
create policy "demo complaints" on complaints for all using (true) with check (true);
