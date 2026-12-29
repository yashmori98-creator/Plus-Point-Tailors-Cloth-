-- Run this once in Supabase -> SQL Editor -> New Query -> Run
-- New schema: website_settings (JSONB) + website_admins allowlist

-- 1. Website settings table
CREATE TABLE public.website_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  settings JSONB NOT NULL DEFAULT '{"animationsEnabled": false, "prices": {}}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE public.website_settings
ENABLE ROW LEVEL SECURITY;

-- 3. Admin allowlist table
CREATE TABLE public.website_admins (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE public.website_admins
ENABLE ROW LEVEL SECURITY;

-- 4. Check whether logged-in user is an approved admin
CREATE OR REPLACE FUNCTION public.is_website_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.website_admins
    WHERE user_id = (SELECT auth.uid())
  );
$$;

GRANT EXECUTE ON FUNCTION public.is_website_admin()
TO authenticated;

-- 5. Public can read website settings
CREATE POLICY "Public can read website settings"
ON public.website_settings
FOR SELECT
TO anon, authenticated
USING (true);

-- 6. Only approved admins can update settings
CREATE POLICY "Approved admins can update settings"
ON public.website_settings
FOR UPDATE
TO authenticated
USING (public.is_website_admin())
WITH CHECK (public.is_website_admin());

-- 7. Only approved admins can insert settings
CREATE POLICY "Approved admins can insert settings"
ON public.website_settings
FOR INSERT
TO authenticated
WITH CHECK (public.is_website_admin());

-- 8. Initial settings row (animations OFF by default for all visitors)
INSERT INTO public.website_settings (id, settings)
VALUES (1, '{"animationsEnabled": false, "prices": {}}'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- 9. Approve your auth email as admin (run after you create the auth user)
INSERT INTO public.website_admins (user_id)
SELECT id
FROM auth.users
WHERE email = 'yashmori98@gmail.com'
ON CONFLICT (user_id) DO NOTHING;

-- Verify
SELECT
  u.email,
  a.user_id
FROM public.website_admins a
JOIN auth.users u ON u.id = a.user_id;
