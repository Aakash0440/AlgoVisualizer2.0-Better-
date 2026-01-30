-- Create profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  created_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Create algorithm progress table
create table if not exists public.algorithm_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  algorithm_name text not null,
  status text default 'not_started',
  completed_at timestamp with time zone,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique(user_id, algorithm_name)
);

alter table public.algorithm_progress enable row level security;

create policy "progress_select_own" on public.algorithm_progress for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.algorithm_progress for insert with check (auth.uid() = user_id);
create policy "progress_update_own" on public.algorithm_progress for update using (auth.uid() = user_id);

-- Create achievements table
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_type text not null,
  unlocked_at timestamp with time zone default now(),
  unique(user_id, achievement_type)
);

alter table public.achievements enable row level security;

create policy "achievements_select_own" on public.achievements for select using (auth.uid() = user_id);
create policy "achievements_insert_own" on public.achievements for insert with check (auth.uid() = user_id);

-- Create chat history table
create table if not exists public.chat_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  algorithm_name text not null,
  role text not null,
  content text not null,
  created_at timestamp with time zone default now()
);

alter table public.chat_history enable row level security;

create policy "chat_select_own" on public.chat_history for select using (auth.uid() = user_id);
create policy "chat_insert_own" on public.chat_history for insert with check (auth.uid() = user_id);

-- Create trigger for auto-profile creation
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'username', new.email)
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
