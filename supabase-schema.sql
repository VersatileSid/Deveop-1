-- College Study Portal Supabase Schema
-- Run this in your Supabase SQL Editor

-- 1. Profiles Table (Extends Supabase Auth users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  college_id text unique not null,
  full_name text not null,
  college_email text unique not null,
  branch text not null,
  section text not null,
  semester integer not null check (semester between 1 and 8),
  role text not null default 'student' check (role in ('student', 'moderator', 'admin')),
  status text not null default 'active' check (status in ('active', 'suspended', 'flagged')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. OTP Verifications Table
create table if not exists public.otp_verifications (
  id uuid default gen_random_uuid() primary key,
  college_id text not null,
  college_email text not null,
  otp_code text not null,
  expires_at timestamp with time zone not null,
  verified boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Study Materials Table
create table if not exists public.study_materials (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  branch text not null,
  section text not null default 'ALL',
  semester integer not null check (semester between 1 and 8),
  subject text not null,
  material_type text not null check (material_type in ('Notes', 'PYQ', 'Lab', 'Assignment', 'Slides')),
  file_url text not null,
  file_path text not null,
  file_size bigint not null,
  file_type text not null,
  uploader_id uuid references public.profiles(id) on delete cascade not null,
  uploader_college_id text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  rejection_reason text,
  view_count integer default 0 not null,
  download_count integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Material Reports Table
create table if not exists public.material_reports (
  id uuid default gen_random_uuid() primary key,
  material_id uuid references public.study_materials(id) on delete cascade not null,
  reporter_id uuid references public.profiles(id) on delete cascade not null,
  reason text not null,
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.otp_verifications enable row level security;
alter table public.study_materials enable row level security;
alter table public.material_reports enable row level security;

-- RLS Policies
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);

create policy "Approved materials are viewable by everyone" on public.study_materials for select using (status = 'approved' or uploader_id = auth.uid() or exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'moderator')));
create policy "Students can insert materials" on public.study_materials for insert with check (auth.uid() = uploader_id);
create policy "Uploaders can delete their own materials" on public.study_materials for delete using (auth.uid() = uploader_id or exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'moderator')));
create policy "Moderators and admins can update materials status" on public.study_materials for update using (exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'moderator')));

create policy "Reports viewable by moderators and admins" on public.material_reports for select using (exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'moderator')));
create policy "Students can create reports" on public.material_reports for insert with check (auth.uid() = reporter_id);
