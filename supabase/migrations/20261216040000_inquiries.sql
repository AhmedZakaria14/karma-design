create table public.inquiries (
 ref text primary key check(ref ~ '^KAD-[A-F0-9]{16}$'),
 created_at timestamptz not null default now(),
 name varchar(120) not null check(trim(name)<>''),
 phone varchar(40) not null check(trim(phone)<>''),
 project_type varchar(100) not null check(trim(project_type)<>''),
 location varchar(160), area varchar(60), budget varchar(80), details varchar(3000), reference_project varchar(120),
 contacted boolean not null default false
);
create index inquiries_recent on public.inquiries(created_at desc,ref);
alter table public.inquiries enable row level security;
revoke all on public.inquiries from public, anon, authenticated;
grant insert(ref,name,phone,project_type,location,area,budget,details,reference_project) on public.inquiries to anon;
grant select,update(contacted) on public.inquiries to authenticated;
create policy submit on public.inquiries for insert to anon with check(true);
create policy inbox on public.inquiries for select to authenticated using ((select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8');
create policy followup on public.inquiries for update to authenticated using ((select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8') with check ((select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8');
notify pgrst,'reload schema';
