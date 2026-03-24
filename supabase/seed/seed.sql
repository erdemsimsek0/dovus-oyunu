insert into public.users (id, email, full_name, phone, role) values
('11111111-1111-1111-1111-111111111111','owner1@demo.com','Burak Aydın','+905321111111','business_owner'),
('22222222-2222-2222-2222-222222222222','owner2@demo.com','Selin Aksoy','+905322222222','business_owner'),
('33333333-3333-3333-3333-333333333333','staff1@demo.com','Ahmet Yılmaz','+905333333333','business_staff'),
('44444444-4444-4444-4444-444444444444','admin@demo.com','Platform Admin','+905344444444','super_admin');

insert into public.businesses (id, owner_user_id, name, slug, category, phone, email, city, district, address, description, status) values
('aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','11111111-1111-1111-1111-111111111111','İstanbul Premium Barber','istanbul-premium-barber','Berber','+902121111111','info@premiumbarber.com','İstanbul','Beşiktaş','Nispetiye Cd. No:12','Premium erkek bakım hizmetleri','active'),
('aaaaaaa2-aaaa-aaaa-aaaa-aaaaaaaaaaa2','22222222-2222-2222-2222-222222222222','Ankara Glow Beauty','ankara-glow-beauty','Güzellik Salonu','+903122222222','merhaba@glowbeauty.com','Ankara','Çankaya','Tunalı Hilmi Cd. No:40','Cilt bakımı ve güzellik çözümleri','active');

insert into public.branches (id, business_id, name, city, district, address, is_main) values
('bbbbbbb1-bbbb-bbbb-bbbb-bbbbbbbbbbb1','aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','Beşiktaş Şubesi','İstanbul','Beşiktaş','Nispetiye Cd. No:12',true),
('bbbbbbb2-bbbb-bbbb-bbbb-bbbbbbbbbbb2','aaaaaaa2-aaaa-aaaa-aaaa-aaaaaaaaaaa2','Çankaya Şubesi','Ankara','Çankaya','Tunalı Hilmi Cd. No:40',true);

insert into public.staff (id, business_id, branch_id, user_id, full_name, title, is_active) values
('ccccccc1-cccc-cccc-cccc-ccccccccccc1','aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','bbbbbbb1-bbbb-bbbb-bbbb-bbbbbbbbbbb1','33333333-3333-3333-3333-333333333333','Ahmet Yılmaz','Usta Berber',true),
('ccccccc2-cccc-cccc-cccc-ccccccccccc2','aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','bbbbbbb1-bbbb-bbbb-bbbb-bbbbbbbbbbb1',null,'Mehmet Kaya','Berber',true),
('ccccccc3-cccc-cccc-cccc-ccccccccccc3','aaaaaaa2-aaaa-aaaa-aaaa-aaaaaaaaaaa2','bbbbbbb2-bbbb-bbbb-bbbb-bbbbbbbbbbb2',null,'Ece Demir','Uzman Estetisyen',true);

insert into public.services (id, business_id, name, duration_min, price, currency, category, is_active) values
('ddddddd1-dddd-dddd-dddd-ddddddddddd1','aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','Saç Kesimi',45,450,'TRY','Saç',true),
('ddddddd2-dddd-dddd-dddd-ddddddddddd2','aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','Sakal Tasarımı',30,300,'TRY','Sakal',true),
('ddddddd3-dddd-dddd-dddd-ddddddddddd3','aaaaaaa2-aaaa-aaaa-aaaa-aaaaaaaaaaa2','Cilt Bakımı',60,900,'TRY','Cilt',true);

insert into public.staff_services (staff_id, service_id) values
('ccccccc1-cccc-cccc-cccc-ccccccccccc1','ddddddd1-dddd-dddd-dddd-ddddddddddd1'),
('ccccccc2-cccc-cccc-cccc-ccccccccccc2','ddddddd2-dddd-dddd-dddd-ddddddddddd2'),
('ccccccc3-cccc-cccc-cccc-ccccccccccc3','ddddddd3-dddd-dddd-dddd-ddddddddddd3');

insert into public.working_hours (entity_type, entity_id, day_of_week, start_time, end_time, is_closed)
select 'branch', 'bbbbbbb1-bbbb-bbbb-bbbb-bbbbbbbbbbb1', d, '09:00', '20:00', false from generate_series(1,6) d;

insert into public.working_hours (entity_type, entity_id, day_of_week, start_time, end_time, is_closed)
select 'branch', 'bbbbbbb2-bbbb-bbbb-bbbb-bbbbbbbbbbb2', d, '10:00', '19:00', false from generate_series(1,6) d;

insert into public.customers (id, business_id, full_name, phone, email) values
('eeeeeee1-eeee-eeee-eeee-eeeeeeeeeee1','aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','Mert Can','+905355551111','mert@example.com');

insert into public.appointments (business_id, branch_id, customer_id, staff_id, service_id, start_at, end_at, status, source)
values ('aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','bbbbbbb1-bbbb-bbbb-bbbb-bbbbbbbbbbb1','eeeeeee1-eeee-eeee-eeee-eeeeeeeeeee1','ccccccc1-cccc-cccc-cccc-ccccccccccc1','ddddddd1-dddd-dddd-dddd-ddddddddddd1', now() + interval '1 day', now() + interval '1 day 45 min', 'confirmed', 'web');

insert into public.subscriptions (business_id, plan_name, status, starts_at, ends_at, max_staff, max_branches)
values
('aaaaaaa1-aaaa-aaaa-aaaa-aaaaaaaaaaa1','Pro','active',now() - interval '15 days',now() + interval '350 days',20,5),
('aaaaaaa2-aaaa-aaaa-aaaa-aaaaaaaaaaa2','Starter','trial',now() - interval '3 days',now() + interval '27 days',5,2);
