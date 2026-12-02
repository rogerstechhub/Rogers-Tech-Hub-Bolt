-- Secure referral attribution and verified-signup rewards.
create or replace function public.attach_referral_on_signup()
returns trigger language plpgsql security definer set search_path=public as $$
declare code text;
begin
 code:=upper(coalesce(new.raw_user_meta_data->>'referral_code',''));
 if code<>'' then
  update public.referrals set referred_user_id=new.id,status='joined'
  where referral_code=code and referred_user_id is null and referrer_id<>new.id;
 end if;
 return new;
end; $$;
drop trigger if exists attach_referral_on_signup_trigger on auth.users;
create trigger attach_referral_on_signup_trigger after insert on auth.users
for each row execute function public.attach_referral_on_signup();

create or replace function public.qualify_referral_on_email_confirmation()
returns trigger language plpgsql security definer set search_path=public as $$
declare referrer uuid;
begin
 if old.email_confirmed_at is null and new.email_confirmed_at is not null then
  update public.referrals set status='qualified' where referred_user_id=new.id and status='joined'
  returning referrer_id into referrer;
  if referrer is not null then
   insert into public.member_points(user_id,points) values(referrer,50)
   on conflict(user_id) do update set points=public.member_points.points+50,updated_at=now();
  end if;
 end if;
 return new;
end; $$;
drop trigger if exists qualify_referral_on_email_confirmation_trigger on auth.users;
create trigger qualify_referral_on_email_confirmation_trigger after update of email_confirmed_at on auth.users
for each row execute function public.qualify_referral_on_email_confirmation();