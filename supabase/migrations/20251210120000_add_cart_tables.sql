-- Add balance to profiles
alter table profiles add column if not exists balance numeric(10, 2) default 0.00;

-- Create orders table
create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  total numeric(10, 2) not null,
  status text check (status in ('pending', 'completed', 'cancelled')) default 'pending',
  payment_method text check (payment_method in ('balance', 'card', 'transfer', 'oxxo')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create order items table
create table if not exists order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade not null,
  product_name text not null,
  quantity integer not null default 1,
  price numeric(10, 2) not null,
  subtotal numeric(10, 2) generated always as (quantity * price) stored
);

-- RLS
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "Users can view their own orders" on orders
  for select using (auth.uid() = user_id);

create policy "Users can create their own orders" on orders
  for insert with check (auth.uid() = user_id);

create policy "Users can view their own order items" on order_items
  for select using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

create policy "Users can create their own order items" on order_items
  for insert with check (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );
