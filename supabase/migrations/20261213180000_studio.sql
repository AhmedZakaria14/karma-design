begin;
create table public.ka_content (
 id int primary key check(id=1),
 body jsonb not null check(jsonb_typeof(body)='object' and octet_length(body::text)<2000000),
 revision int not null default 0, updated_at timestamptz not null default now()
);
create table public.ka_history(revision integer primary key, body jsonb not null, updated_at timestamptz not null);
alter table public.ka_content enable row level security;
alter table public.ka_history enable row level security;
revoke all on public.ka_content, public.ka_history from public, anon, authenticated;
grant select on public.ka_content to anon, authenticated;
grant update(body) on public.ka_content to authenticated;
grant select on public.ka_history to authenticated;
insert into public.ka_content(id,body) values(1,'{}');
create policy ka_read on public.ka_content for select to anon,authenticated using(true);
create policy ka_edit on public.ka_content for update to authenticated using ((select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8') with check ((select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8');
create policy ka_versions on public.ka_history for select to authenticated using ((select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8');
create function public.ka_backup() returns trigger language plpgsql security definer set search_path='' as $$
begin
insert into public.ka_history values(old.revision,old.body,old.updated_at);
new.revision:=old.revision+1;
new.updated_at:=now();
return new;
end; $$;
revoke execute on function public.ka_backup() from public, anon, authenticated;
create trigger ka_save before update on public.ka_content for each row execute function public.ka_backup();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('ka-media','ka-media',true,52428800,array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm']);
create policy ka_upload on storage.objects for insert to authenticated with check(bucket_id='ka-media' and (select auth.uid())='10ad9816-9727-4af7-b092-439bdeb37fc8');
commit;
select id,revision,has_table_privilege('anon','public.ka_content','UPDATE') as anonymous_write from public.ka_content;
