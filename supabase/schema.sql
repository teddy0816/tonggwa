-- 1Q25 데이터베이스. Supabase › SQL Editor에 통째로 붙여 넣고 Run 하세요. 여러 번 실행해도 안전합니다.

-- 1) 학습 기록: 사용자 한 명당 한 줄 (북마크, 최근 본 개념, 읽은 개념, 오답, 빈칸 점수)
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;

drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
drop policy if exists "progress_delete_own" on public.progress;
create policy "progress_select_own" on public.progress for select to authenticated using (auth.uid() = user_id);
create policy "progress_insert_own" on public.progress for insert to authenticated with check (auth.uid() = user_id);
create policy "progress_update_own" on public.progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "progress_delete_own" on public.progress for delete to authenticated using (auth.uid() = user_id);

-- 2) AI 사용량: 사용자별 하루 횟수 (Edge Function이 use_ai()로만 올림)
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null default (now() at time zone 'Asia/Seoul')::date,
  count int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
drop policy if exists "ai_usage_select_own" on public.ai_usage;
create policy "ai_usage_select_own" on public.ai_usage for select to authenticated using (auth.uid() = user_id);
-- insert/update 정책은 일부러 만들지 않습니다. 아래 함수만 올릴 수 있습니다.

-- 3) 한 번 쓸 때마다 1 올리고, 한도 안이면 남은 횟수를, 넘으면 -1을 돌려줍니다.
create or replace function public.use_ai(daily_limit int)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  n int;
  today date := (now() at time zone 'Asia/Seoul')::date;
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  insert into public.ai_usage (user_id, day, count) values (auth.uid(), today, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
  returning count into n;
  if n > daily_limit then
    return -1;
  end if;
  return daily_limit - n;
end;
$$;
revoke all on function public.use_ai(int) from public, anon;
grant execute on function public.use_ai(int) to authenticated;
