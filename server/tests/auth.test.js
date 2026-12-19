const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const db = require('./helpers/db');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.close);

const creds = { email: 'student@example.com', password: 'correct-horse-9' };

describe('register', () => {
  test('creates a user and returns a token without the hash', async () => {
    const res = await request(app).post('/api/auth/register').send(creds);
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(JSON.stringify(res.body)).not.toMatch(/passwordHash/);
  });

  test('stores a bcrypt hash, never the plain password', async () => {
    await request(app).post('/api/auth/register').send(creds);
    const user = await User.findOne({ email: creds.email }).select('+passwordHash');
    expect(user.passwordHash).toMatch(/^\$2[aby]\$/);
    expect(user.passwordHash).not.toContain(creds.password);
  });

  test('duplicate email returns 409, even with different casing', async () => {
    await request(app).post('/api/auth/register').send(creds);
    const res = await request(app).post('/api/auth/register').send({ ...creds, email: 'STUDENT@example.com' });
    expect(res.status).toBe(409);
  });
});

describe('login', () => {
  beforeEach(() => request(app).post('/api/auth/register').send(creds));

  test('succeeds with correct credentials', async () => {
    const res = await request(app).post('/api/auth/login').send(creds);
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('wrong password and unknown email give the same response', async () => {
    const wrongPassword = await request(app).post('/api/auth/login').send({ ...creds, password: 'wrong-password' });
    const unknownEmail = await request(app).post('/api/auth/login').send({ email: 'ghost@example.com', password: 'whatever-1' });
    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body).toEqual(unknownEmail.body);
  });
});
