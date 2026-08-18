-- Fix WANR 1: Function Search Path Mutable
ALTER FUNCTION public.handle_new_user() SET search_path = public;

-- Fix WARN 2 & 3: Restrict execution of SECURITY DEFINER functions
-- revoke execute on all functions from public first
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.has_active_subscription(uuid) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;

-- Grant execute only to necessary roles
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.has_active_subscription(uuid) TO authenticated, service_role;
-- handle_new_user is only for the trigger (postgres role usually)
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;