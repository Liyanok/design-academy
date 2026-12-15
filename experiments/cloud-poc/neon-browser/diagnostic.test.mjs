import assert from 'node:assert/strict';
import {diagnostic} from './diagnostic.mjs';
assert.deepEqual(diagnostic({code:'40001',message:'secret'}),{category:'SERVICE_ERROR',code:'40001'});
assert.deepEqual(diagnostic({code:'P0001',message:'CONFLICT'}),{category:'CONFLICT',code:'P0001'});
assert.deepEqual(diagnostic({code:'permission-denied',message:'private'}),{category:'DENIED',code:'permission-denied'});
assert.deepEqual(diagnostic({code:'private-id',message:'https://secret.example/token'}),{category:'OTHER',code:null});
console.log('PASS 4 sanitized error mapping assertions');
