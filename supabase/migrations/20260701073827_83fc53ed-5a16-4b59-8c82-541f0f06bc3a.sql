
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon, authenticated, PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, PUBLIC;

DROP POLICY IF EXISTS "job_apps public insert" ON public.job_applications;
CREATE POLICY "job_apps public insert" ON public.job_applications FOR INSERT TO anon, authenticated
WITH CHECK (length(name) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 200 AND email LIKE '%@%');

DROP POLICY IF EXISTS "inquiries public insert" ON public.inquiries;
CREATE POLICY "inquiries public insert" ON public.inquiries FOR INSERT TO anon, authenticated
WITH CHECK (length(name) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 200 AND email LIKE '%@%' AND length(message) BETWEEN 1 AND 5000);
