-- Revoke ALL access to the security definer functions from public and authenticated, then allow only service_role (internal use).
REVOKE ALL ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, authenticated;
REVOKE ALL ON FUNCTION public.has_active_subscription(uuid) FROM PUBLIC, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, authenticated;

-- Grant to service_role so it can be called by internal triggers or functions if needed
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO service_role;
GRANT EXECUTE ON FUNCTION public.has_active_subscription(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;