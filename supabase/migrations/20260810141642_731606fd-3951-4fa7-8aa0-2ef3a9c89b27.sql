-- 1. Restrict public insert on generated_reports
DROP POLICY IF EXISTS "Anyone can insert reports" ON public.generated_reports;
CREATE POLICY "Authenticated users can insert reports"
ON public.generated_reports
FOR INSERT
TO authenticated
WITH CHECK (true);

REVOKE INSERT ON public.generated_reports FROM anon;
REVOKE ALL ON public.generated_reports FROM anon;
GRANT SELECT, INSERT, DELETE ON public.generated_reports TO authenticated;
GRANT ALL ON public.generated_reports TO service_role;

-- 2. Lock down SECURITY DEFINER function execution
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO service_role;