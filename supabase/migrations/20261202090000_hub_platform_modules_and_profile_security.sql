-- Rogers Tech Hub platform ecosystem and privilege hardening
create extension if not exists pgcrypto;

-- Prevent members from assigning themselves an administrator role.
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile name" on public.profiles;
revoke all on public.profiles from anon;
revoke insert,update,delete,truncate,references,trigger on public.profiles from authenticated;
grant select on public.profiles to authenticated;
grant insert(id,email,full_name) on public.profiles to authenticated;
grant update(full_name) on public.profiles to authenticated;
create policy "Users can insert own member profile" on public.profiles for insert to authenticated
 with check(id=auth.uid() and role='member');
create policy "Users can update own profile name only" on public.profiles for update to authenticated
 using(id=auth.uid()) with check(id=auth.uid());

create or replace function public.guard_profile_role() returns trigger language plpgsql
set search_path=public as $$
begin
 if current_user <> 'service_role' and coalesce(auth.jwt()->'app_metadata'->>'role','') <> 'admin' then
  if tg_op='INSERT' then new.role:='member';
  elsif new.role is distinct from old.role then raise exception 'Profile role changes require administrator authorization'; end if;
 end if;
 return new;
end; $$;
drop trigger if exists guard_profile_role_trigger on public.profiles;
create trigger guard_profile_role_trigger before insert or update on public.profiles
 for each row execute function public.guard_profile_role();

create table if not exists public.community_posts(id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,body text not null check(char_length(body) between 1 and 3000),image_url text,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table if not exists public.community_comments(id uuid primary key default gen_random_uuid(),post_id uuid not null references public.community_posts(id) on delete cascade,user_id uuid not null references auth.users(id) on delete cascade,body text not null check(char_length(body) between 1 and 1500),created_at timestamptz not null default now());
create table if not exists public.community_reactions(post_id uuid not null references public.community_posts(id) on delete cascade,user_id uuid not null references auth.users(id) on delete cascade,reaction text not null default 'like' check(reaction in('like','helpful','celebrate')),created_at timestamptz not null default now(),primary key(post_id,user_id,reaction));

create table if not exists public.store_products(id uuid primary key default gen_random_uuid(),title text not null,slug text not null unique,description text not null default '',category text not null default 'Digital resource',price_ugx bigint not null default 0 check(price_ugx>=0),price_usd numeric(10,2) not null default 0 check(price_usd>=0),cover_url text,download_url text,published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.store_orders(id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,product_id uuid not null references public.store_products(id),status text not null default 'payment_pending' check(status in('payment_pending','paid','cancelled','refunded')),amount_ugx bigint not null check(amount_ugx>=0),payment_reference text,created_at timestamptz not null default now());

create table if not exists public.academy_courses(id uuid primary key default gen_random_uuid(),title text not null,slug text not null unique,description text not null default '',level text not null default 'Beginner',lessons jsonb not null default '[]'::jsonb,published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.course_enrollments(id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,course_id uuid not null references public.academy_courses(id) on delete cascade,progress integer not null default 0 check(progress between 0 and 100),completed_lessons jsonb not null default '[]'::jsonb,enrolled_at timestamptz not null default now(),updated_at timestamptz not null default now(),unique(user_id,course_id));

create table if not exists public.hub_events(id uuid primary key default gen_random_uuid(),title text not null,description text not null default '',starts_at timestamptz not null,ends_at timestamptz,location text not null default 'Online',event_url text,published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.event_registrations(event_id uuid not null references public.hub_events(id) on delete cascade,user_id uuid not null references auth.users(id) on delete cascade,created_at timestamptz not null default now(),primary key(event_id,user_id));

create table if not exists public.member_points(user_id uuid primary key references auth.users(id) on delete cascade,points integer not null default 0 check(points>=0),updated_at timestamptz not null default now());
create table if not exists public.referrals(id uuid primary key default gen_random_uuid(),referrer_id uuid not null references auth.users(id) on delete cascade,referral_code text not null unique,referred_user_id uuid unique references auth.users(id) on delete set null,status text not null default 'invited' check(status in('invited','joined','qualified')),created_at timestamptz not null default now());
create table if not exists public.site_scans(id uuid primary key default gen_random_uuid(),user_id uuid references auth.users(id) on delete set null,target_url text not null,performance_score integer,accessibility_score integer,best_practices_score integer,seo_score integer,report jsonb not null default '{}'::jsonb,created_at timestamptz not null default now());
create table if not exists public.analytics_events(id uuid primary key default gen_random_uuid(),user_id uuid references auth.users(id) on delete set null,event_name text not null,page_path text,metadata jsonb not null default '{}'::jsonb,created_at timestamptz not null default now());

create index if not exists community_posts_created_idx on public.community_posts(created_at desc);
create index if not exists community_comments_post_idx on public.community_comments(post_id,created_at);
create index if not exists store_products_published_idx on public.store_products(published,created_at desc);
create index if not exists hub_events_published_idx on public.hub_events(published,starts_at);
create index if not exists analytics_events_created_idx on public.analytics_events(created_at desc);

alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.community_reactions enable row level security;
alter table public.store_products enable row level security;
alter table public.store_orders enable row level security;
alter table public.academy_courses enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.hub_events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.member_points enable row level security;
alter table public.referrals enable row level security;
alter table public.site_scans enable row level security;
alter table public.analytics_events enable row level security;

create policy "posts public read" on public.community_posts for select using(true);
create policy "members create own posts" on public.community_posts for insert to authenticated with check(user_id=auth.uid());
create policy "members update own posts" on public.community_posts for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "members delete own posts" on public.community_posts for delete to authenticated using(user_id=auth.uid());
create policy "comments public read" on public.community_comments for select using(true);
create policy "members create own comments" on public.community_comments for insert to authenticated with check(user_id=auth.uid());
create policy "members delete own comments" on public.community_comments for delete to authenticated using(user_id=auth.uid());
create policy "reactions public read" on public.community_reactions for select using(true);
create policy "members manage own reactions" on public.community_reactions for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());

create policy "published products public read" on public.store_products for select using(published=true or ((auth.jwt()->'app_metadata'->>'role')='admin'));
create policy "members read own orders" on public.store_orders for select to authenticated using(user_id=auth.uid() or ((auth.jwt()->'app_metadata'->>'role')='admin'));
create policy "members create own orders" on public.store_orders for insert to authenticated with check(user_id=auth.uid() and status='payment_pending');
create policy "published courses public read" on public.academy_courses for select using(published=true or ((auth.jwt()->'app_metadata'->>'role')='admin'));
create policy "members read own enrollments" on public.course_enrollments for select to authenticated using(user_id=auth.uid());
create policy "members enroll themselves" on public.course_enrollments for insert to authenticated with check(user_id=auth.uid() and progress=0);
create policy "members update own learning progress" on public.course_enrollments for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "published events public read" on public.hub_events for select using(published=true or ((auth.jwt()->'app_metadata'->>'role')='admin'));
create policy "members read registrations" on public.event_registrations for select to authenticated using(user_id=auth.uid());
create policy "members register themselves" on public.event_registrations for insert to authenticated with check(user_id=auth.uid());
create policy "members cancel own registration" on public.event_registrations for delete to authenticated using(user_id=auth.uid());
create policy "leaderboard public read" on public.member_points for select using(true);
create policy "members read own referrals" on public.referrals for select to authenticated using(referrer_id=auth.uid());
create policy "members create own referrals" on public.referrals for insert to authenticated with check(referrer_id=auth.uid());
create policy "members read own scans" on public.site_scans for select to authenticated using(user_id=auth.uid());
create policy "visitors create scans" on public.site_scans for insert with check(user_id is null or user_id=auth.uid());
create policy "members read own analytics" on public.analytics_events for select to authenticated using(user_id=auth.uid());
create policy "visitors record analytics" on public.analytics_events for insert with check(user_id is null or user_id=auth.uid());

revoke all on public.store_products,public.academy_courses,public.hub_events,public.member_points from anon,authenticated;
grant select on public.store_products,public.academy_courses,public.hub_events,public.member_points to anon,authenticated;
revoke all on public.store_orders,public.course_enrollments,public.event_registrations,public.referrals,public.site_scans,public.analytics_events from anon,authenticated;
grant select,insert on public.store_orders to authenticated;
grant select,insert,update on public.course_enrollments to authenticated;
grant select,insert,delete on public.event_registrations to authenticated;
grant select,insert on public.referrals to authenticated;
grant select,insert on public.site_scans to anon,authenticated;
grant select,insert on public.analytics_events to anon,authenticated;
grant select,insert,update,delete on public.community_posts to authenticated;
grant select,insert,delete on public.community_comments to authenticated;
grant select,insert,delete on public.community_reactions to authenticated;
grant select on public.community_posts,public.community_comments,public.community_reactions to anon;
