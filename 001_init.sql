-- Admins are added only from the Supabase SQL editor (see README). No client can write this table.
create table public.admin_users (user_id uuid primary key references auth.users on delete cascade);
alter table public.admin_users enable row level security;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admin_users where user_id = auth.uid()) $$;

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, tagline text, biography text, email text, location text,
  profile_image_url text, github_url text, linkedin_url text,
  updated_at timestamptz not null default now()
);
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  description text, problem_statement text, solution text,
  technologies text[] not null default '{}',
  image_url text, github_url text, demo_url text,
  status text not null default 'In progress',
  is_published boolean not null default false,
  display_order int not null default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null, category text not null,
  proficiency int check (proficiency between 0 and 100),
  display_order int not null default 0, created_at timestamptz not null default now(),
  unique (name, category)
);
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null, position text not null, duration text, description text,
  technologies text[] not null default '{}', certificate_url text,
  display_order int not null default 0
);
create table public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null, degree text not null, specialization text,
  start_year int, graduation_year int, description text
);
create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null, organization text not null, issue_date date,
  credential_url text, file_url text, description text,
  is_published boolean not null default false
);
create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  file_url text not null, file_name text not null,
  uploaded_at timestamptz not null default now(),
  is_current boolean not null default false
);
create unique index one_current_resume on public.resumes (is_current) where is_current;

-- Written only by Edge Functions using the service role (which bypasses RLS).
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 200),
  subject text not null check (char_length(subject) <= 150),
  message text not null check (char_length(message) <= 3000),
  status text not null default 'new' check (status in ('new','read','archived')),
  created_at timestamptz not null default now()
);
create index on public.contact_messages (created_at desc);
create table public.analytics_events (
  id bigint generated always as identity primary key,
  event_type text not null, page_path text not null, project_slug text,
  referrer_category text, created_at timestamptz not null default now()
);
create index on public.analytics_events (created_at);

do $$
declare t text;
begin
  foreach t in array array['profiles','projects','skills','experiences','education','certifications','resumes','contact_messages','analytics_events'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
  foreach t in array array['profiles','skills','experiences','education'] loop
    execute format('create policy public_read on public.%I for select using (true)', t);
  end loop;
end $$;

create policy public_read on public.projects for select using (is_published);
create policy public_read on public.certifications for select using (is_published);
create policy public_read on public.resumes for select using (is_current);

-- Storage: images are public. Documents are private; visitor downloads still need a signed-URL Edge Function (not built).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('profile-images','profile-images',true, 2097152, array['image/jpeg','image/png','image/webp']),
  ('project-images','project-images',true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('certificates','certificates',false, 5242880, array['application/pdf','image/jpeg','image/png']),
  ('resumes','resumes',false, 5242880, array['application/pdf']);

create policy admin_files on storage.objects for all to authenticated
  using (bucket_id in ('profile-images','project-images','certificates','resumes') and public.is_admin())
  with check (bucket_id in ('profile-images','project-images','certificates','resumes') and public.is_admin());
