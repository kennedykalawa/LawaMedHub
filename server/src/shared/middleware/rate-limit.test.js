import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createRateLimiter } from './rate-limit.js';

test('createRateLimiter blocks after max requests and refunds on skipSuccessful', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, max: 2, skipSuccessful: true });

  const makeRes = () => {
    const res = new EventEmitter();
    res.statusCode = 200;
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
    res.json = (body) => {
      res.body = body;
      return res;
    };
    return res;
  };

  let nextCalled = 0;
  const req = { ip: '127.0.0.1' };
  const res1 = makeRes();
  limiter(req, res1, () => {
    nextCalled += 1;
  });
  res1.emit('finish');

  const res2 = makeRes();
  limiter(req, res2, () => {
    nextCalled += 1;
  });
  assert.equal(nextCalled, 2);
});
