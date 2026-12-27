create table public.threads (
  code text primary key default replace(gen_random_uuid()::text, '-', ''),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 4096),
  -- needed so people can only edit their own rows
  user_id uuid not null default auth.uid() references auth.users on delete cascade
);
create index on public.threads (user_id);

alter table public.threads enable row level security;
create policy "owners only" on public.threads for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- users may only ever write the data column (codes are always random)
revoke all on public.threads from anon, authenticated;
grant select, delete on public.threads to authenticated;
grant insert (data), update (data) on public.threads to authenticated;

-- public read: one row, only if you know its code (no listing)
create function public.get_thread(p_code text) returns jsonb
language sql stable security definer set search_path = '' as
$$ select data from public.threads where code = p_code $$;
revoke all on function public.get_thread(text) from public;
grant execute on function public.get_thread(text) to anon, authenticated;

-- 25 threads per person
create function public.limit_threads() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.user_id::text));
  if (select count(*) from public.threads where user_id = new.user_id) >= 25 then
    raise exception 'You have reached the limit of 25 threads';
  end if;
  return new;
end $$;
create trigger limit_threads before insert on public.threads
  for each row execute function public.limit_threads();
