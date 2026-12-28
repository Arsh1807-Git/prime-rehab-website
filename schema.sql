begin;
create table public.appointments (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null check (char_length(name) between 2 and 90),
 phone text not null check(phone ~ '^[0-9]{10,15}$'),
 email varchar(180),
 service varchar(40) not null,
 preferred_at timestamptz not null,
 visit text not null check (visit in ('clinic','home')),
 message varchar(400),
 consent boolean not null check(consent),
 status text not null default 'requested' check(status in ('requested','confirmed','cancelled','completed'))
);
alter table public.appointments enable row level security;
revoke all on public.appointments from public, anon, authenticated;
grant select,insert,update on public.appointments to service_role;
create unique index active_request on public.appointments(phone,preferred_at) where status in ('requested','confirmed');
create index appointment_recent on public.appointments(phone,created_at);
create index appointment_order on public.appointments(created_at desc);
create function public.limit_requests() returns trigger language plpgsql set search_path='' as $$
begin
 perform pg_advisory_xact_lock(hashtext(new.phone));
 if (select count(*) from public.appointments where phone=new.phone and created_at>now()-interval '15 minutes')>=5 then
 raise exception 'Rate limited';
 end if;
 return new;
end $$;
create trigger limit_requests before insert on public.appointments for each row execute function public.limit_requests();
commit;
