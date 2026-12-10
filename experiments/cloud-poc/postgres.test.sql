\set ON_ERROR_STOP on
SET ROLE poc_client;
SELECT set_config('poc.fixture_actor','A',false);
DO $$ BEGIN
 IF poc.save('A','L1',1,'in_progress',0,'op1')<>'saved' THEN RAISE EXCEPTION 'P01 save'; END IF;
 IF (SELECT revision FROM poc.progress WHERE activity='L1') IS DISTINCT FROM 1 THEN RAISE EXCEPTION 'P01 read'; END IF;
 IF poc.save('A','L1',1,'in_progress',0,'op1')<>'duplicate' THEN RAISE EXCEPTION 'P02 retry'; END IF;
 BEGIN PERFORM poc.save('A','L1',1,'completed',0,'op1'); RAISE EXCEPTION 'expected denial'; EXCEPTION WHEN raise_exception THEN IF SQLERRM<>'OP_REUSE' THEN RAISE; END IF; END;
 BEGIN PERFORM poc.save('A','L1',1,'completed',0,'op2'); RAISE EXCEPTION 'expected denial'; EXCEPTION WHEN raise_exception THEN IF SQLERRM<>'CONFLICT' THEN RAISE; END IF; END;
 PERFORM poc.save('A','L2',1,'completed',0,'op2');
 IF (SELECT count(*) FROM poc.progress)<>2 THEN RAISE EXCEPTION 'P03 count'; END IF;
 BEGIN UPDATE poc.progress SET revision=99; RAISE EXCEPTION 'direct write accepted'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN UPDATE poc.members SET role='mentor'; RAISE EXCEPTION 'role changed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM poc.save('A','L1',2,'completed',1,'op3'); RAISE EXCEPTION 'invalid accepted'; EXCEPTION WHEN raise_exception THEN IF SQLERRM<>'INVALID' THEN RAISE; END IF; END;
END $$;
SELECT set_config('poc.fixture_actor','B',false);
DO $$ BEGIN
 IF EXISTS(SELECT 1 FROM poc.progress) THEN RAISE EXCEPTION 'P04 cross-user read'; END IF;
 BEGIN PERFORM poc.save('A','L1',1,'completed',1,'bad'); RAISE EXCEPTION 'cross-user write'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
SELECT set_config('poc.fixture_actor','B',false);
SELECT poc.save('B','L1',1,'completed',0,'b1');
SELECT set_config('poc.fixture_actor','U',false);
DO $$ BEGIN IF EXISTS(SELECT 1 FROM poc.progress) THEN RAISE EXCEPTION 'P05 unassigned read'; END IF; END $$;
SELECT set_config('poc.fixture_actor','M',false);
DO $$ BEGIN
 IF (SELECT count(*) FROM poc.progress)<>2 OR EXISTS(SELECT 1 FROM poc.progress WHERE owner='B') THEN RAISE EXCEPTION 'P06 mentor scope'; END IF;
 BEGIN PERFORM poc.save('A','L1',1,'completed',1,'bad'); RAISE EXCEPTION 'mentor write'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
UPDATE poc.members SET active=false WHERE uid='M';
SET ROLE poc_client;
DO $$ BEGIN IF EXISTS(SELECT 1 FROM poc.progress) THEN RAISE EXCEPTION 'P07 revoke'; END IF; END $$;
RESET ROLE;
SET ROLE poc_guest;
DO $$ BEGIN
 BEGIN PERFORM count(*) FROM poc.progress; RAISE EXCEPTION 'P08 guest read'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM poc.save('A','L1',1,'completed',1,'bad'); RAISE EXCEPTION 'P08 guest write'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
SELECT 'PASS PostgreSQL synthetic policy and mutation assertions' AS result;
