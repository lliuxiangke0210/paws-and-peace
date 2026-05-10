-- =============================================
-- 爪子与和平 Paws & Peace — Supabase Schema
-- Run this in your Supabase SQL Editor to set up
-- =============================================

-- 1. Users table (extends Supabase auth.users)
create table if not exists public.users (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  name        text not null,
  phone       text,
  address     text,
  avatar      text,
  verified    boolean default false,
  created_at  timestamptz default now()
);

alter table public.users enable row level security;

create policy "Users can read own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- 2. Pets table
create table if not exists public.pets (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  species     text not null check (species in ('dog', 'cat')),
  breed       text not null,
  age         text not null,
  gender      text not null check (gender in ('male', 'female')),
  distance    text,
  location    text not null,
  image       text not null,
  tags        text[] default '{}',
  description text,
  status      text default 'available' check (status in ('available', 'pending', 'adopted')),
  created_at  timestamptz default now()
);

alter table public.pets enable row level security;

create policy "Anyone can read available pets"
  on public.pets for select
  using (status = 'available');

-- 3. Applications table
create table if not exists public.applications (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.users(id) on delete cascade,
  pet_id          uuid not null references public.pets(id) on delete cascade,
  applicant_name  text not null,
  phone           text not null,
  address         text not null,
  housing_type    text,
  reason          text,
  status          text default 'pending' check (status in ('pending', 'reviewing', 'approved', 'rejected')),
  created_at      timestamptz default now()
);

alter table public.applications enable row level security;

create policy "Users can read own applications"
  on public.applications for select
  using (auth.uid() = user_id);

create policy "Users can insert own applications"
  on public.applications for insert
  with check (auth.uid() = user_id);

-- 4. Notifications table
create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.users(id) on delete cascade,
  title       text not null,
  content     text not null,
  type        text default 'system' check (type in ('application', 'match', 'system', 'tips')),
  pet_id      uuid references public.pets(id) on delete set null,
  is_read     boolean default false,
  created_at  timestamptz default now()
);

alter table public.notifications enable row level security;

create policy "Users can read own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "Users can update own notifications"
  on public.notifications for update
  using (auth.uid() = user_id);

-- 5. Seed data: default pets
insert into public.pets (name, species, breed, age, gender, distance, location, image, tags, description, status) values
(
  '花生', 'dog', '比格犬 (Beagle)', '2岁', 'male', '2.5km', '北京市朝阳区',
  'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800',
  array['新到', '已接种'],
  '花生是一个非常精力充沛的小家伙。他喜欢在公园里探索每一个角落。',
  'available'
),
(
  '桔子', 'cat', '橘猫', '8个月', 'female', '1.2km', '北京市海淀区',
  'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=800',
  array['已接种', '性格温顺'],
  '桔子很文静，喜欢安静地呆在窗台晒太阳。',
  'available'
),
(
  '阳光', 'dog', '金毛寻回犬', '3个月', 'female', '5.0km', '北京市朝阳区',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
  array['金毛混合', '非常活泼'],
  '阳光正如她的名字，是每个人的开心果。',
  'available'
),
(
  '公爵', 'cat', '缅因猫', '4岁', 'male', '0.8km', '北京市东城区',
  'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800',
  array['颜值担当', '成熟稳重'],
  '公爵是一只非常有气质的猫。',
  'available'
),
(
  '柯比', 'dog', '柯基', '1.5岁', 'male', '3.2km', '北京市朝阳区',
  'https://images.unsplash.com/photo-1513245530247-9b50b55500d4?auto=format&fit=crop&q=80&w=800',
  array['温顺', '已绝育'],
  '柯比喜欢户外运动，对人非常友好。',
  'available'
),
(
  '巴纳比', 'dog', '金毛混血', '2岁', 'male', '3.2km', '北京市朝阳区',
  'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=800',
  array['已接种', '健康', '受过训练', '对儿童友好'],
  '巴纳比是一个温柔、深情的大男孩。它最喜欢在阳光下打盹，或者陪你在公园里悠闲散步。',
  'available'
);
