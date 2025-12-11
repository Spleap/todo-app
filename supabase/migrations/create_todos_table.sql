create table if not exists todos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) not null,
  title text not null,
  is_completed boolean default false,
  created_at timestamptz default now()
);

alter table todos enable row level security;

create policy "Users can manage their own todos"
on todos for all
using ( auth.uid() = user_id )
with check ( auth.uid() = user_id );

grant all privileges on table todos to authenticated;
grant select on table todos to anon;
