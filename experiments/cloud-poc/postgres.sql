-- Disposable local PostgreSQL only. Fixture identity is NOT an authenticated JWT.
BEGIN;
CREATE ROLE poc_client NOLOGIN;
CREATE ROLE poc_guest NOLOGIN;
CREATE SCHEMA poc;
REVOKE ALL ON SCHEMA poc FROM PUBLIC;
GRANT USAGE ON SCHEMA poc TO poc_client,poc_guest;
CREATE TABLE poc.members(uid text PRIMARY KEY, role text NOT NULL, active boolean NOT NULL, assigned text[] NOT NULL DEFAULT '{}');
INSERT INTO poc.members VALUES ('A','learner',true,'{}'),('B','learner',true,'{}'),('M','mentor',true,'{A}'),('U','none',true,'{}');
CREATE TABLE poc.progress(owner text REFERENCES poc.members, activity text CHECK(activity IN ('L1','L2')), version int NOT NULL CHECK(version=1), state text NOT NULL CHECK(state IN ('in_progress','completed')), revision int NOT NULL CHECK(revision>0), updated_at timestamptz NOT NULL, PRIMARY KEY(owner,activity));
CREATE TABLE poc.ops(owner text REFERENCES poc.members, operation_id text CHECK(operation_id ~ '^[A-Za-z0-9_-]{1,64}$'), activity text NOT NULL, version int NOT NULL, state text NOT NULL, base_revision int NOT NULL, PRIMARY KEY(owner,operation_id));
CREATE FUNCTION poc.actor() RETURNS text LANGUAGE sql STABLE SET search_path=pg_catalog AS $$ SELECT nullif(current_setting('poc.fixture_actor',true),'') $$;
CREATE FUNCTION poc.can_read(target text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=pg_catalog AS $$
 SELECT EXISTS(SELECT 1 FROM poc.members m JOIN poc.members t ON t.uid=target WHERE m.uid=poc.actor() AND m.active AND t.active AND t.role='learner' AND ((m.role='learner' AND m.uid=target) OR (m.role='mentor' AND target=ANY(m.assigned))))
$$;
ALTER TABLE poc.progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY read_progress ON poc.progress FOR SELECT TO poc_client USING(poc.can_read(owner));
REVOKE ALL ON ALL TABLES IN SCHEMA poc FROM PUBLIC,poc_client,poc_guest;
GRANT SELECT ON poc.progress TO poc_client;
CREATE FUNCTION poc.save(target text, a text, v int, s text, rev int, op text) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE prior poc.ops%ROWTYPE; current_rev int;
BEGIN
 -- Lock membership row for same learner, serializing operations and revision checks.
 PERFORM 1 FROM poc.members WHERE uid=target AND uid=poc.actor() AND active AND role='learner' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'DENIED' USING ERRCODE='42501'; END IF;
 IF a IS NULL OR a NOT IN ('L1','L2') OR v IS DISTINCT FROM 1 OR s IS NULL OR s NOT IN ('in_progress','completed') OR rev IS NULL OR rev<0 OR op IS NULL OR op !~ '^[A-Za-z0-9_-]{1,64}$' THEN RAISE EXCEPTION 'INVALID'; END IF;
 SELECT * INTO prior FROM poc.ops WHERE owner=target AND operation_id=op;
 IF FOUND THEN
  IF (prior.activity,prior.version,prior.state,prior.base_revision) IS DISTINCT FROM (a,v,s,rev) THEN RAISE EXCEPTION 'OP_REUSE'; END IF;
  RETURN 'duplicate';
 END IF;
 SELECT revision INTO current_rev FROM poc.progress WHERE owner=target AND activity=a;
 IF coalesce(current_rev,0)<>rev THEN RAISE EXCEPTION 'CONFLICT'; END IF;
 INSERT INTO poc.progress VALUES(target,a,v,s,rev+1,clock_timestamp()) ON CONFLICT(owner,activity) DO UPDATE SET version=excluded.version,state=excluded.state,revision=excluded.revision,updated_at=excluded.updated_at;
 INSERT INTO poc.ops VALUES(target,op,a,v,s,rev);
 RETURN 'saved';
END $$;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA poc FROM PUBLIC,poc_guest,poc_client;
GRANT EXECUTE ON FUNCTION poc.can_read(text),poc.save(text,text,int,text,int,text) TO poc_client;
COMMIT;
