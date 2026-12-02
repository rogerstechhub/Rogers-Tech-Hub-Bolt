drop policy if exists "hub admins can view all profiles" on public.profiles;
create policy "hub admins can view all profiles" on public.profiles for select to authenticated using (public.is_hub_admin());
do $$
declare t text;
begin
 foreach t in array array['cms_content','inquiries','reviews','support','website_visits','admin_audit_logs','admin_notifications','site_settings'] loop
  execute format('drop policy if exists "hub admins manage %1$s" on public.%1$I',t);
  execute format('create policy "hub admins manage %1$s" on public.%1$I for all to authenticated using (public.is_hub_admin()) with check (public.is_hub_admin())',t);
  execute format('grant select, insert, update, delete on public.%I to authenticated',t);
 end loop;
 grant select on public.profiles to authenticated;
end $$;