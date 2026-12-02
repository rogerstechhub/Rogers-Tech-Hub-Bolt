create or replace function public.is_hub_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin') $$;
revoke all on function public.is_hub_admin() from public,anon;
grant execute on function public.is_hub_admin() to authenticated;
do $$
declare t text;
begin
 foreach t in array array['community_posts','community_comments','community_reactions','store_products','store_orders','academy_courses','course_enrollments','hub_events','event_registrations','member_points','referrals','site_scans','analytics_events'] loop
  execute format('drop policy if exists "hub admins manage %1$s" on public.%1$I',t);
  execute format('create policy "hub admins manage %1$s" on public.%1$I for all to authenticated using (public.is_hub_admin()) with check (public.is_hub_admin())',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 end loop;
end $$;