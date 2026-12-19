// These tests never touch the database, so they run anywhere.
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');

const SOME_ID = '507f1f77bcf86cd799439011';
const goodToken = () => jwt.sign({}, process.env.JWT_SECRET, { subject: SOME_ID, algorithm: 'HS256' });
const auth = () => ({ Authorization: `Bearer ${goodToken()}` });

describe('basics', () => {
  test('health check', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('unknown route returns JSON 404', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body.error.message).toBeDefined();
  });

  test('malformed JSON returns 400', async () => {
    const res = await request(app).post('/api/auth/login').set('Content-Type', 'application/json').send('{bad');
    expect(res.status).toBe(400);
  });

  test('oversized body returns 413', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'a@b.co', password: 'x'.repeat(20000) });
    expect(res.status).toBe(413);
  });

  test('security headers are present', async () => {
    const res = await request(app).get('/api/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});

describe('token handling', () => {
  test('missing token returns 401', async () => {
    expect((await request(app).get('/api/applications')).status).toBe(401);
  });

  test('token signed with a different secret returns 401', async () => {
    const forged = jwt.sign({}, 'a-completely-different-secret-value-1234', { subject: SOME_ID });
    const res = await request(app).get('/api/applications').set('Authorization', `Bearer ${forged}`);
    expect(res.status).toBe(401);
  });

  test('expired token returns 401', async () => {
    const expired = jwt.sign({}, process.env.JWT_SECRET, { subject: SOME_ID, expiresIn: -10 });
    const res = await request(app).get('/api/applications').set('Authorization', `Bearer ${expired}`);
    expect(res.status).toBe(401);
  });

  test('alg none token returns 401', async () => {
    const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
    const unsigned = `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: SOME_ID })}.`;
    const res = await request(app).get('/api/applications').set('Authorization', `Bearer ${unsigned}`);
    expect(res.status).toBe(401);
  });
});

describe('input validation before the database', () => {
  test('register rejects a bad email and a short password', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'nope', password: 'short' });
    expect(res.status).toBe(400);
    expect(res.body.error.details.length).toBe(2);
  });

  test('login rejects NoSQL operator objects', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: { $ne: null }, password: 'x' });
    expect(res.status).toBe(400);
  });

  test('invalid id returns 400', async () => {
    const res = await request(app).get('/api/applications/not-an-id').set(auth());
    expect(res.status).toBe(400);
  });

  test('invalid stage filter returns 400', async () => {
    expect((await request(app).get('/api/applications?stage=banana').set(auth())).status).toBe(400);
  });

  test('operator injection in a query filter returns 400', async () => {
    const res = await request(app).get('/api/applications?stage[$ne]=applied').set(auth());
    expect(res.status).toBe(400);
  });

  test('create rejects a javascript: link', async () => {
    const res = await request(app).post('/api/applications').set(auth())
      .send({ company: 'X', jobUrl: 'javascript:alert(1)', mode: 'off_campus' });
    expect(res.status).toBe(400);
  });
});
