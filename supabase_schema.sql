-- =============================================
-- Premium 777 Realtors — Supabase Database Setup
-- Run this in your Supabase SQL Editor
-- =============================================

-- Enable UUID support
create extension if not exists "uuid-ossp";

-- ─── PROFILES ───────────────────────────────
create table if not exists profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  phone text,
  created_at timestamp with time zone default now()
);

alter table profiles enable row level security;

create policy "Users manage own profile"
  on profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ─── CONSULTATIONS ──────────────────────────
create table if not exists consultations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  preferred_date date not null,
  message text,
  status text check (status in ('pending', 'confirmed', 'cancelled')) default 'pending',
  created_at timestamp with time zone default now()
);

create index if not exists idx_consultations_user on consultations(user_id);

alter table consultations enable row level security;

create policy "Users manage own consultations"
  on consultations
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ─── PROPERTY VISITS ────────────────────────
create table if not exists property_visits (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  property_id text not null,
  preferred_date date not null,
  notes text,
  status text check (status in ('pending', 'confirmed', 'cancelled')) default 'pending',
  created_at timestamp with time zone default now()
);

create index if not exists idx_property_visits_user on property_visits(user_id);

alter table property_visits enable row level security;

create policy "Users manage own visits"
  on property_visits
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
