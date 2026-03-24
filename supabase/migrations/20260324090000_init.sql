create extension if not exists "pgcrypto";

create type app_role as enum ('customer','business_owner','business_staff','super_admin');
create type business_status as enum ('draft','active','suspended');
create type work_entity_type as enum ('business','branch','staff');
create type appointment_status as enum ('pending','confirmed','completed','cancelled','no_show');
create type appointment_source as enum ('web','admin','walk_in','whatsapp');
create type payment_type as enum ('deposit','full','adjustment');
create type payment_status as enum ('pending','paid','refunded','failed');
create type coupon_type as enum ('percent','fixed');
create type notification_channel as enum ('email','sms','whatsapp');
create type notification_status as enum ('queued','sent','failed');
create type subscription_status as enum ('trial','active','cancelled','expired');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  phone text,
  role app_role not null default 'customer',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.users(id),
  name text not null,
  slug text not null unique,
  category text not null,
  phone text,
  email text,
  city text not null,
  district text not null,
  address text not null,
  description text,
  cover_image_url text,
  logo_url text,
  status business_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.branches (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null,
  phone text,
  city text not null,
  district text not null,
  address text not null,
  lat numeric(9,6),
  lng numeric(9,6),
  is_main boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.staff (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  user_id uuid references public.users(id),
  full_name text not null,
  phone text,
  title text,
  bio text,
  avatar_url text,
  color text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null,
  description text,
  duration_min integer not null check (duration_min > 0),
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'TRY',
  category text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.staff_services (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references public.staff(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete cascade,
  custom_duration_min integer,
  custom_price numeric(12,2),
  unique(staff_id, service_id)
);

create table public.working_hours (
  id uuid primary key default gen_random_uuid(),
  entity_type work_entity_type not null,
  entity_id uuid not null,
  day_of_week integer not null check(day_of_week between 0 and 6),
  start_time time,
  end_time time,
  is_closed boolean not null default false
);

create table public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  staff_id uuid references public.staff(id) on delete cascade,
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now(),
  check (start_at < end_at)
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  full_name text not null,
  phone text not null,
  email text,
  birth_date date,
  gender text,
  notes text,
  last_visit_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  code text not null,
  type coupon_type not null,
  value numeric(10,2) not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  usage_limit integer,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (business_id, code)
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  staff_id uuid not null references public.staff(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete restrict,
  start_at timestamptz not null,
  end_at timestamptz not null,
  status appointment_status not null default 'pending',
  source appointment_source not null default 'web',
  notes text,
  coupon_id uuid references public.coupons(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (start_at < end_at)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  amount numeric(12,2) not null,
  currency text not null default 'TRY',
  type payment_type not null,
  status payment_status not null,
  provider text,
  transaction_ref text,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  appointment_id uuid references public.appointments(id) on delete set null,
  rating integer not null check (rating between 1 and 5),
  comment text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  appointment_id uuid references public.appointments(id) on delete cascade,
  channel notification_channel not null,
  template_key text not null,
  status notification_status not null default 'queued',
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  plan_name text not null,
  status subscription_status not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  max_staff integer not null,
  max_branches integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_businesses_city_district_category on public.businesses(city, district, category);
create index idx_staff_business_branch on public.staff(business_id, branch_id, is_active);
create index idx_services_business_active on public.services(business_id, is_active);
create index idx_working_hours_entity_day on public.working_hours(entity_type, entity_id, day_of_week);
create index idx_blocked_times_lookup on public.blocked_times(business_id, branch_id, staff_id, start_at, end_at);
create index idx_appointments_business_date on public.appointments(business_id, start_at);
create index idx_appointments_branch_staff_window on public.appointments(branch_id, staff_id, start_at, end_at);
create index idx_appointments_customer_status on public.appointments(customer_id, status, start_at desc);
create index idx_customers_business_phone on public.customers(business_id, phone);
create index idx_reviews_business_published on public.reviews(business_id, is_published, created_at desc);

alter table public.users enable row level security;
alter table public.businesses enable row level security;
alter table public.branches enable row level security;
alter table public.staff enable row level security;
alter table public.services enable row level security;
alter table public.staff_services enable row level security;
alter table public.working_hours enable row level security;
alter table public.blocked_times enable row level security;
alter table public.customers enable row level security;
alter table public.appointments enable row level security;
alter table public.payments enable row level security;
alter table public.reviews enable row level security;
alter table public.coupons enable row level security;
alter table public.notifications enable row level security;
alter table public.subscriptions enable row level security;

create or replace function public.current_user_role()
returns app_role
language sql
stable
as $$
  select coalesce((select role from public.users where id = auth.uid()), 'customer'::app_role);
$$;

create or replace function public.user_owns_business(target_business_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.businesses b
    where b.id = target_business_id and b.owner_user_id = auth.uid()
  );
$$;

create or replace function public.user_is_business_staff(target_business_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.staff s where s.business_id = target_business_id and s.user_id = auth.uid()
  );
$$;

create policy "public_businesses_read" on public.businesses for select using (status = 'active' or public.user_owns_business(id) or public.current_user_role() = 'super_admin');
create policy "owner_or_admin_manage_businesses" on public.businesses for all using (public.user_owns_business(id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(id) or public.current_user_role() = 'super_admin');

create policy "tenant_branches_access" on public.branches for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_staff_access" on public.staff for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_services_access" on public.services for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_customers_access" on public.customers for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_appointments_access" on public.appointments for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_blocked_times_access" on public.blocked_times for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_reviews_access" on public.reviews for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_coupons_access" on public.coupons for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_notifications_access" on public.notifications for all using (public.user_owns_business(business_id) or public.user_is_business_staff(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');
create policy "tenant_subscriptions_access" on public.subscriptions for all using (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin') with check (public.user_owns_business(business_id) or public.current_user_role() = 'super_admin');

create policy "staff_services_tenant_access" on public.staff_services for all
using (
  exists (select 1 from public.staff s where s.id = staff_id and (public.user_owns_business(s.business_id) or public.user_is_business_staff(s.business_id) or public.current_user_role() = 'super_admin'))
)
with check (
  exists (select 1 from public.staff s where s.id = staff_id and (public.user_owns_business(s.business_id) or public.current_user_role() = 'super_admin'))
);

create policy "working_hours_tenant_access" on public.working_hours for all
using (
  public.current_user_role() = 'super_admin' or
  (
    entity_type = 'business' and public.user_owns_business(entity_id)
  ) or (
    entity_type = 'branch' and exists (select 1 from public.branches b where b.id = entity_id and (public.user_owns_business(b.business_id) or public.user_is_business_staff(b.business_id)))
  ) or (
    entity_type = 'staff' and exists (select 1 from public.staff s where s.id = entity_id and (public.user_owns_business(s.business_id) or public.user_is_business_staff(s.business_id)))
  )
);

create policy "customers_self_profile" on public.users for select using (id = auth.uid() or public.current_user_role() = 'super_admin');
create policy "customers_self_appointments" on public.appointments for select using (
  exists (select 1 from public.customers c where c.id = customer_id and c.email = auth.jwt() ->> 'email')
  or public.current_user_role() in ('business_owner','business_staff','super_admin')
);

create policy "payments_by_tenant" on public.payments for all using (
  exists (
    select 1
    from public.appointments a
    where a.id = appointment_id
      and (public.user_owns_business(a.business_id) or public.user_is_business_staff(a.business_id) or public.current_user_role() = 'super_admin')
  )
);

create policy "review_after_completed_appointment" on public.reviews for insert
with check (
  appointment_id is null or exists (
    select 1 from public.appointments a
    where a.id = appointment_id
      and a.customer_id = customer_id
      and a.status = 'completed'
  )
);
