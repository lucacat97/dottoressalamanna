ALTER POLICY "Anyone can view course editions" ON public.course_editions TO anon, authenticated USING (status IN ('upcoming', 'completed'));
CREATE POLICY "Admins can view all course editions" ON public.course_editions FOR SELECT TO authenticated USING (public.has_role((SELECT auth.uid()), 'admin'::public.app_role));
CREATE POLICY "Participants can view accessible course editions" ON public.course_editions FOR SELECT TO authenticated USING (public.has_course_access((SELECT auth.uid()), id));

-- Regression checks execute the actual public policy against each visibility state.
DO $tests$
DECLARE
  predicate text;
  candidate text;
  allowed boolean;
BEGIN
  SELECT pg_get_expr(polqual, polrelid) INTO predicate
  FROM pg_policy WHERE polrelid = 'public.course_editions'::regclass
    AND polname = 'Anyone can view course editions';
  FOREACH candidate IN ARRAY ARRAY['upcoming', 'completed', 'ongoing', 'draft', 'cancelled'] LOOP
    EXECUTE format('SELECT COALESCE((%s), false) FROM (SELECT $1::text AS status) AS course_editions', predicate)
      INTO allowed USING candidate;
    IF allowed IS DISTINCT FROM (candidate IN ('upcoming', 'completed')) THEN
      RAISE EXCEPTION 'Course visibility regression for status %', candidate;
    END IF;
  END LOOP;
  EXECUTE format('SELECT COALESCE((%s), false) FROM (SELECT NULL::text AS status) AS course_editions', predicate) INTO allowed;
  IF allowed THEN RAISE EXCEPTION 'Null course status must not be public'; END IF;
END;
$tests$;