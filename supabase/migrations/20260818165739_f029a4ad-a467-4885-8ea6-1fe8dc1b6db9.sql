-- Revoke ALL access to public functions.
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM PUBLIC;

-- Only service role and authenticated (if specifically needed)
-- Actually, the linter says public can execute. This means the default GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO PUBLIC must have happened at some point?
-- Let's explicitly revoke from PUBLIC.
REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO public; -- Standard

-- Security Definer functions should generally NOT be public.
-- If the app needs to call them (like has_role for auth), we grant to authenticated.
-- But the linter is saying "Public can execute".

-- Let's try:
REVOKE ALL ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.has_active_subscription(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC;

-- Re-grant just to authenticated if needed by the app logic
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_active_subscription(uuid) TO authenticated;

-- And service_role
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO service_role;
GRANT EXECUTE ON FUNCTION public.has_active_subscription(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;