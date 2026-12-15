import {test,expect} from '@playwright/test'
import {createCloudSession} from '../src/cloud/session'
import {createMockPort} from '../src/cloud/mock'
import {fixtures} from '../src/cloud/contract'
import type {CloudCommand,CloudPort,CloudRow} from '../src/cloud/contract'
const id=fixtures[0].id
test('CLAB06 uncertain acknowledgement keeps same operation and no false confirmation',async()=>{
 const mock=createMockPort(),calls:CloudCommand[]=[];let fail=true
 const port:CloudPort={...mock,async save(c){calls.push({...c});const result=await mock.save(c);if(fail){fail=false;throw Error('NETWORK')}return result}}
 const session=createCloudSession(port,()=> 'fixed-op')
 await session.signIn('a@example.com','fixture-only');await session.change(id,'completed')
 expect(session.snapshot().pending?.operationId).toBe('fixed-op');expect(session.snapshot().rows).toEqual([]);expect(session.snapshot().problem).toBe('NETWORK')
 await session.retry();expect(calls.map(c=>c.operationId)).toEqual(['fixed-op','fixed-op']);expect(session.snapshot().pending).toBeNull();expect(session.snapshot().rows?.[0].revision).toBe(1);expect(session.snapshot().message).toBe('confirmed')
})
test('CLAB07 authoritative denial hides previous records',async()=>{
 const mock=createMockPort();let revoked=false
 const port:CloudPort={...mock,read:async a=>{if(revoked)throw Object.assign(Error('denied'),{code:'permission-denied'});return mock.read(a)}}
 const session=createCloudSession(port,()=> 'one')
 await session.signIn('a@example.com','fixture-only');await session.change(id,'completed');expect(session.snapshot().rows?.length).toBe(1)
 revoked=true;await session.reload();expect(session.snapshot().rows).toBeNull();expect(session.snapshot().problem).toBe('DENIED');await session.signOut();expect(session.snapshot().actor).toBeNull()
})
test('CLAB08 invalid read does not convert unknown into empty or save',async()=>{
 const mock=createMockPort();let sends=0
 const port:CloudPort={...mock,read:async()=>[{id,contentVersion:1,state:'completed',revision:0,updatedAt:1}] as CloudRow[],save:async()=>{sends++;return 'saved'}}
 const session=createCloudSession(port)
 await session.signIn('a@example.com','fixture-only');expect(session.snapshot().rows).toBeNull();expect(session.snapshot().problem).toBe('INVALID_RESPONSE');await session.change(id,'completed');expect(sends).toBe(0)
})
test('CLAB09 stale conflict retains pending, discard requires confirmation',async()=>{
 const mock=createMockPort(),port:CloudPort={...mock,save:async()=>{throw Error('CONFLICT')}}
 const session=createCloudSession(port,()=> 'stale')
 await session.signIn('a@example.com','fixture-only');await session.change(id,'completed');expect(session.snapshot().problem).toBe('CONFLICT');expect(session.snapshot().pending?.operationId).toBe('stale')
 session.discard(false);expect(session.snapshot().pending).not.toBeNull();await session.signOut();expect(session.snapshot().actor).toBe('a');session.discard(true);expect(session.snapshot().rows).toBeNull();expect(session.snapshot().pending).toBeNull();await session.reload();expect(session.snapshot().rows).toEqual([])
})
test('CLAB10 account change during read rejects prior actor data',async()=>{
 const mock=createMockPort();let changed=false
 const port:CloudPort={...mock,identity:()=>changed?'b':mock.identity(),read:async a=>{const result=await mock.read(a);changed=true;return result}}
 const session=createCloudSession(port)
 await session.signIn('a@example.com','fixture-only');expect(session.snapshot().rows).toBeNull();expect(session.snapshot().problem).toBe('IDENTITY')
})
