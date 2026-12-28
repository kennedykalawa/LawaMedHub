import test from 'node:test';
import assert from 'node:assert/strict';
import { errorHandler, notFoundHandler } from './error-handler.js';

test('notFoundHandler returns 404 with method and URL', () => {
  let payload;
  const res = {
    statusCode: 0,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      payload = body;
      return this;
    },
  };

  notFoundHandler({ method: 'GET', originalUrl: '/api/missing' }, res);
  assert.equal(res.statusCode, 404);
  assert.match(payload.error, /GET \/api\/missing/);
});

test('errorHandler returns provided status and message', () => {
  let payload;
  const res = {
    statusCode: 0,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      payload = body;
      return this;
    },
  };

  const err = new Error('Bad input');
  err.status = 400;
  errorHandler(err, {}, res, () => {});
  assert.equal(res.statusCode, 400);
  assert.equal(payload.error, 'Bad input');
});
