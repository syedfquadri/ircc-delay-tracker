create extension if not exists pgcrypto;

create type public.app_role as enum ('user', 'admin');
create type public.profile_status as enum ('active', 'suspended', 'deleted');
create type public.application_type as enum ('express_entry', 'non_express_entry');
create type public.residence_type as enum ('inland', 'outland', 'unknown');
create type public.case_stage as enum (
  'aor',
  'medical',
  'biometrics',
  'eligibility',
  'security_cv',
  'portal_ppr',
  'copr',
  'completed'
);
create type public.security_cv_status as enum (
  'not_started',
  'cv_requested',
  'additional_verification',
  'enhanced_security',
  'security_screening',
  'unknown'
);
create type public.moderation_status as enum ('active', 'flagged', 'hidden', 'deleted');
create type public.audit_action as enum (
  'create',
  'update',
  'delete',
  'restore',
  'hide',
  'flag',
  'admin_update'
);
create type public.flag_category as enum (
  'suspicious',
  'duplicate',
  'spam',
  'low_quality',
  'abuse'
);
create type public.flag_status as enum ('open', 'resolved', 'dismissed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  alias text not null,
  role public.app_role not null default 'user',
  status public.profile_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_alias_length check (char_length(alias) between 3 and 40),
  constraint profiles_alias_format check (alias ~ '^[A-Za-z0-9][A-Za-z0-9_-]{2,39}$')
);

create table public.cases (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  application_type public.application_type not null,
  stream text not null,
  residence_type public.residence_type not null default 'unknown',
  country_of_residence text,
  visa_office text,
  aor_date date not null,
  biometrics_date date,
  medical_date date,
  pal_date date,
  ppr_date date,
  copr_date date,
  current_stage public.case_stage not null,
  security_cv_status public.security_cv_status not null default 'unknown',
  security_cv_start_date date,
  last_ircc_update_date date,
  completed_date date,
  private_note text,
  moderation_status public.moderation_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint cases_stream_length check (char_length(stream) between 1 and 120),
  constraint cases_private_note_length check (private_note is null or char_length(private_note) <= 1200),
  constraint cases_no_future_aor check (aor_date <= current_date),
  constraint cases_completed_after_aor check (completed_date is null or completed_date >= aor_date),
  constraint cases_security_after_aor check (security_cv_start_date is null or security_cv_start_date >= aor_date)
);

create table public.case_events (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  event_type text not null,
  event_date date not null,
  note text,
  created_at timestamptz not null default now(),
  constraint case_events_note_length check (note is null or char_length(note) <= 800)
);

create table public.case_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  case_id uuid references public.cases(id) on delete set null,
  action public.audit_action not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.case_flags (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  category public.flag_category not null,
  status public.flag_status not null default 'open',
  note text,
  resolution_note text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  constraint case_flags_note_length check (note is null or char_length(note) <= 800),
  constraint case_flags_resolution_length check (resolution_note is null or char_length(resolution_note) <= 800)
);

create index cases_owner_id_idx on public.cases(owner_id);
create index cases_public_analytics_idx on public.cases(moderation_status, application_type, current_stage, aor_date);
create index case_events_case_id_idx on public.case_events(case_id);
create index case_audit_log_case_id_idx on public.case_audit_log(case_id);
create index case_audit_log_actor_id_idx on public.case_audit_log(actor_id);
create index case_flags_case_id_idx on public.case_flags(case_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger cases_set_updated_at
before update on public.cases
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and status = 'active'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base_alias text;
begin
  base_alias := coalesce(
    nullif(regexp_replace(split_part(new.email, '@', 1), '[^A-Za-z0-9_-]', '', 'g'), ''),
    'member'
  );

  insert into public.profiles (id, email, alias)
  values (
    new.id,
    new.email,
    left(base_alias || '_' || substr(new.id::text, 1, 8), 40)
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.cases enable row level security;
alter table public.case_events enable row level security;
alter table public.case_audit_log enable row level security;
alter table public.case_flags enable row level security;

create policy "profiles owner read"
on public.profiles for select
using (id = auth.uid() or public.is_admin());

create policy "profiles owner update alias"
on public.profiles for update
using (id = auth.uid())
with check (id = auth.uid() and role = 'user' and status = 'active');

create policy "profiles admin update"
on public.profiles for update
using (public.is_admin())
with check (public.is_admin());

create policy "cases owner read"
on public.cases for select
using (owner_id = auth.uid() or public.is_admin());

create policy "cases owner insert"
on public.cases for insert
with check (owner_id = auth.uid());

create policy "cases owner update"
on public.cases for update
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "cases admin update"
on public.cases for update
using (public.is_admin())
with check (public.is_admin());

create policy "cases owner delete"
on public.cases for delete
using (owner_id = auth.uid() or public.is_admin());

create policy "case events owner read"
on public.case_events for select
using (
  exists (
    select 1 from public.cases
    where cases.id = case_events.case_id
      and (cases.owner_id = auth.uid() or public.is_admin())
  )
);

create policy "case events owner write"
on public.case_events for all
using (
  exists (
    select 1 from public.cases
    where cases.id = case_events.case_id
      and cases.owner_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.cases
    where cases.id = case_events.case_id
      and cases.owner_id = auth.uid()
  )
);

create policy "audit owner and admin read"
on public.case_audit_log for select
using (
  public.is_admin()
  or exists (
    select 1 from public.cases
    where cases.id = case_audit_log.case_id
      and cases.owner_id = auth.uid()
  )
);

create policy "audit authenticated insert"
on public.case_audit_log for insert
with check (actor_id = auth.uid() or public.is_admin());

create policy "flags admin read"
on public.case_flags for select
using (public.is_admin());

create policy "flags authenticated insert"
on public.case_flags for insert
with check (reporter_id = auth.uid() or public.is_admin());

create policy "flags admin update"
on public.case_flags for update
using (public.is_admin())
with check (public.is_admin());
