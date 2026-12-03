-- Misc Maths leaderboard. Paste into Supabase > SQL Editor and press Run (safe to run twice).
create table if not exists public.mm_scores (
  id bigint generated always as identity primary key,
  class_code text not null check (class_code ~ '^[A-Z0-9-]{1,12}$'),
  day date not null,
  round int not null check (round between 1 and 99),
  seconds int not null check (seconds between 10 and 600),
  name text not null check (char_length(name) between 1 and 20),
  correct int not null check (correct between 0 and 400 and correct <= seconds * 2), -- 2 per second is already superhuman
  wrong int not null check (wrong between 0 and 400),
  created_at timestamptz not null default now()
);
create index if not exists mm_scores_board on public.mm_scores (class_code, day, round, seconds);

alter table public.mm_scores enable row level security;
grant select, insert on public.mm_scores to anon;

drop policy if exists "read scores" on public.mm_scores;
create policy "read scores" on public.mm_scores for select to anon using (true);

-- Students can only add scores for (roughly) today; nobody can edit or delete through the website.
drop policy if exists "add a score" on public.mm_scores;
create policy "add a score" on public.mm_scores for insert to anon
  with check (day between current_date - 1 and current_date + 1);

-- Live leaderboard updates
do $$ begin
  alter publication supabase_realtime add table public.mm_scores;
exception when duplicate_object then null; end $$;
