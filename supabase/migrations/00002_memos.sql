-- memos: core table for voice memos
create type public.memo_status as enum ('processing', 'completed', 'failed');
create type public.output_format as enum ('memo', 'bullets', 'meeting_notes');

create table public.memos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text,
  raw_transcript text,
  organized_text text,
  output_format public.output_format default 'memo' not null,
  audio_duration integer, -- seconds
  status public.memo_status default 'processing' not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.memos enable row level security;

create policy "Users can view own memos"
  on public.memos for select
  using (auth.uid() = user_id);

create policy "Users can insert own memos"
  on public.memos for insert
  with check (auth.uid() = user_id);

create policy "Users can update own memos"
  on public.memos for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own memos"
  on public.memos for delete
  using (auth.uid() = user_id);

create trigger memos_updated_at
  before update on public.memos
  for each row execute function public.update_updated_at();

create index memos_user_id_idx on public.memos(user_id);
create index memos_created_at_idx on public.memos(created_at desc);
