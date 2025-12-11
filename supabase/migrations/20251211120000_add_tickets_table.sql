-- Create Ticket Status Enum
create type ticket_status as enum ('en_revision', 'en_proceso', 'atendido');

-- Create Tickets Table
create table tickets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  status ticket_status default 'en_revision',
  reason text not null,
  credentials jsonb,
  profile_name text,
  error_code text,
  image_url text,
  observations text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table tickets enable row level security;

-- Policies
-- Users can view their own tickets
create policy "Users can view own tickets"
  on tickets for select
  using (auth.uid() = user_id);

-- Users can insert their own tickets
create policy "Users can create tickets"
  on tickets for insert
  with check (auth.uid() = user_id);

-- Admins/Support can view all tickets (Assuming admin role logic exists or will be added later)
-- For now, letting users see own. Add Admin policy if 'profiles.role' check is needed.
create policy "Admins can view all tickets"
  on tickets for select
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid() and profiles.role in ('admin', 'support')
    )
  );
  
-- Admins can update tickets
create policy "Admins can update tickets"
  on tickets for update
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid() and profiles.role in ('admin', 'support')
    )
  );
