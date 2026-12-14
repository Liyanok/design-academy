-- REVIEW SNAPSHOT ONLY. Not a migration. Do not execute standalone; grants and schema setup are separate.
CREATE OR REPLACE FUNCTION academy_api.read_progress(target text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ BEGIN IF NOT academy_poc.can_read(target) THEN RAISE EXCEPTION 'DENIED' USING ERRCODE='42501'; END IF; RETURN coalesce((SELECT jsonb_agg(jsonb_build_object('activity',p.activity,'version',p.version,'state',p.state,'revision',p.revision,'updatedAt',p.updated_at) ORDER BY p.activity) FROM academy_poc.progress p WHERE p.owner_uid=target),'[]'::jsonb); END $function$
;

CREATE OR REPLACE FUNCTION academy_api.save_progress(a text, v integer, s text, rev integer, op text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$
DECLARE actor text := auth.user_id(); prior academy_poc.operations%ROWTYPE; current_rev int; saved_at timestamptz;
BEGIN
 PERFORM 1 FROM academy_poc.members WHERE uid=actor AND active AND role='learner' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'DENIED' USING ERRCODE='42501'; END IF;
 IF a IS NULL OR a NOT IN ('L1','L2') OR v IS DISTINCT FROM 1 OR s IS NULL OR s NOT IN ('in_progress','completed') OR rev IS NULL OR rev<0 OR rev>=2147483647 OR op IS NULL OR op !~ '^[A-Za-z0-9_-]{1,64}$' THEN RAISE EXCEPTION 'INVALID'; END IF;
 SELECT * INTO prior FROM academy_poc.operations WHERE owner_uid=actor AND operation_id=op;
 IF FOUND THEN IF (prior.activity,prior.version,prior.state,prior.base_revision) IS DISTINCT FROM (a,v,s,rev) THEN RAISE EXCEPTION 'OP_REUSE'; END IF; RETURN jsonb_build_object('status','duplicate','revision',prior.base_revision+1); END IF;
 SELECT revision INTO current_rev FROM academy_poc.progress WHERE owner_uid=actor AND activity=a;
 IF coalesce(current_rev,0)<>rev THEN RAISE EXCEPTION 'CONFLICT'; END IF;
 saved_at:=clock_timestamp();
 INSERT INTO academy_poc.progress VALUES(actor,a,v,s,rev+1,saved_at) ON CONFLICT(owner_uid,activity) DO UPDATE SET version=excluded.version,state=excluded.state,revision=excluded.revision,updated_at=excluded.updated_at;
 INSERT INTO academy_poc.operations VALUES(actor,op,a,v,s,rev);
 RETURN jsonb_build_object('status','saved','revision',rev+1,'updatedAt',saved_at);
END $function$
;

CREATE OR REPLACE FUNCTION academy_poc.can_read(target text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$ SELECT EXISTS (SELECT 1 FROM academy_poc.members m JOIN academy_poc.members t ON t.uid=target WHERE m.uid=auth.user_id() AND m.active AND t.active AND t.role='learner' AND ((m.role='learner' AND m.uid=target) OR (m.role='mentor' AND EXISTS(SELECT 1 FROM academy_poc.assignments a WHERE a.mentor_uid=m.uid AND a.learner_uid=target)))) $function$
