-- Admin management policies for ecosystem content and operational records.
create or replace function public.is_hub_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;
revoke all on function public.is_hub_admin() from public;
grant execute on function public.is_hub_admin() to authenticated;

do $$
declare t text;
begin
  foreach t in array array['store_products','academy_courses','hub_events','community_posts','community_comments'] loop
    execute format('drop policy if exists %I on public.%I', 'hub_admin_manage_'||t, t);
    execute format('create policy %I on public.%I for all to authenticated using (public.is_hub_admin()) with check (public.is_hub_admin())', 'hub_admin_manage_'||t, t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

drop policy if exists hub_admin_read_orders on public.store_orders;
create policy hub_admin_read_orders on public.store_orders for select to authenticated using (public.is_hub_admin());
drop policy if exists hub_admin_update_orders on public.store_orders;
create policy hub_admin_update_orders on public.store_orders for update to authenticated using (public.is_hub_admin()) with check (public.is_hub_admin());
grant select, update on public.store_orders to authenticated;

drop policy if exists hub_admin_read_registrations on public.event_registrations;
create policy hub_admin_read_registrations on public.event_registrations for select to authenticated using (public.is_hub_admin());
grant select on public.event_registrations to authenticated;

drop policy if exists hub_admin_read_enrollments on public.course_enrollments;
create policy hub_admin_read_enrollments on public.course_enrollments for select to authenticated using (public.is_hub_admin());
grant select on public.course_enrollments to authenticated;

drop policy if exists hub_admin_read_scans on public.site_scans;
create policy hub_admin_read_scans on public.site_scans for select to authenticated using (public.is_hub_admin());
grant select on public.site_scans to authenticated;

drop policy if exists hub_admin_read_analytics on public.analytics_events;
create policy hub_admin_read_analytics on public.analytics_events for select to authenticated using (public.is_hub_admin());
grant select on public.analytics_events to authenticated;

drop policy if exists hub_admin_read_reactions on public.community_reactions;
create policy hub_admin_read_reactions on public.community_reactions for select to authenticated using (public.is_hub_admin());
grant select on public.community_reactions to authenticated;
