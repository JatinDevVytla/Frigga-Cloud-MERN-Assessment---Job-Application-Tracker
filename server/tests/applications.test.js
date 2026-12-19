const request = require('supertest');
const app = require('../src/app');
const Application = require('../src/models/Application');
const db = require('./helpers/db');
const { registerUser, bearer } = require('./helpers/auth');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.close);

const valid = { company: 'Stripe', jobUrl: 'https://stripe.com/jobs/1', mode: 'off_campus' };
const create = (token, body = valid) => request(app).post('/api/applications').set(bearer(token)).send(body);

describe('create', () => {
  test('stores the application with defaults and a derived domain', async () => {
    const token = await registerUser();
    const res = await create(token);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ company: 'Stripe', stage: 'applied', companyDomain: 'stripe.com' });
    expect(res.body.id).toBeDefined();
    expect(res.body.user).toBeUndefined();
  });

  test('job board link leaves the domain empty unless the user supplies one', async () => {
    const token = await registerUser();
    const board = { ...valid, jobUrl: 'https://www.linkedin.com/jobs/view/123' };
    expect((await create(token, board)).body.companyDomain).toBe('');
    expect((await create(token, { ...board, companyDomain: 'stripe.com' })).body.companyDomain).toBe('stripe.com');
  });

  test('ignores a user field in the body (mass assignment)', async () => {
    const owner = await registerUser('owner@example.com');
    const attacker = await registerUser('attacker@example.com');
    const victimDoc = await create(owner);
    const ownerId = String((await Application.findById(victimDoc.body.id)).user);

    const forged = await create(attacker, { ...valid, user: ownerId });
    expect(forged.status).toBe(201);

    const stored = await Application.findById(forged.body.id);
    expect(String(stored.user)).not.toBe(ownerId);
    expect((await request(app).get('/api/applications').set(bearer(owner))).body.total).toBe(1);
    expect((await request(app).get('/api/applications').set(bearer(attacker))).body.total).toBe(1);
  });

  test('rejects an invalid stage', async () => {
    const token = await registerUser();
    expect((await create(token, { ...valid, stage: 'banana' })).status).toBe(400);
  });
});

describe('ownership (IDOR)', () => {
  test("another user cannot read, change or delete someone else's application", async () => {
    const alice = await registerUser('alice@example.com');
    const bob = await registerUser('bob@example.com');
    const { body: item } = await create(alice);

    const get = await request(app).get(`/api/applications/${item.id}`).set(bearer(bob));
    const patch = await request(app).patch(`/api/applications/${item.id}`).set(bearer(bob)).send({ stage: 'rejected' });
    const del = await request(app).delete(`/api/applications/${item.id}`).set(bearer(bob));
    expect([get.status, patch.status, del.status]).toEqual([404, 404, 404]);

    const stillThere = await request(app).get(`/api/applications/${item.id}`).set(bearer(alice));
    expect(stillThere.status).toBe(200);
    expect(stillThere.body.stage).toBe('applied');
  });

  test('lists only the caller\'s own applications', async () => {
    const alice = await registerUser('alice@example.com');
    const bob = await registerUser('bob@example.com');
    await create(alice);
    await create(alice);
    await create(bob);
    expect((await request(app).get('/api/applications').set(bearer(alice))).body.total).toBe(2);
    expect((await request(app).get('/api/applications').set(bearer(bob))).body.total).toBe(1);
  });
});

describe('update and delete', () => {
  test('moves an application through stages', async () => {
    const token = await registerUser();
    const { body: item } = await create(token);
    for (const stage of ['oa', 'tr1', 'hr', 'offer']) {
      const res = await request(app).patch(`/api/applications/${item.id}`).set(bearer(token)).send({ stage });
      expect(res.status).toBe(200);
      expect(res.body.stage).toBe(stage);
    }
  });

  test('empty update returns 400', async () => {
    const token = await registerUser();
    const { body: item } = await create(token);
    expect((await request(app).patch(`/api/applications/${item.id}`).set(bearer(token)).send({})).status).toBe(400);
  });

  test('delete removes the record', async () => {
    const token = await registerUser();
    const { body: item } = await create(token);
    expect((await request(app).delete(`/api/applications/${item.id}`).set(bearer(token))).status).toBe(204);
    expect((await request(app).get(`/api/applications/${item.id}`).set(bearer(token))).status).toBe(404);
  });
});

describe('filters, search and stats', () => {
  test('filters by stage and mode', async () => {
    const token = await registerUser();
    await create(token, { ...valid, company: 'A', stage: 'oa', mode: 'on_campus' });
    await create(token, { ...valid, company: 'B', stage: 'oa', mode: 'off_campus' });
    await create(token, { ...valid, company: 'C', stage: 'hr', mode: 'off_campus' });
    const get = (qs) => request(app).get(`/api/applications?${qs}`).set(bearer(token));
    expect((await get('stage=oa')).body.total).toBe(2);
    expect((await get('stage=oa&mode=on_campus')).body.total).toBe(1);
    expect((await get('mode=off_campus')).body.total).toBe(2);
  });

  test('search escapes regex characters', async () => {
    const token = await registerUser();
    await create(token, { ...valid, company: 'Acme' });
    await create(token, { ...valid, company: 'A.me' });
    const res = await request(app).get('/api/applications?q=A.me').set(bearer(token));
    expect(res.body.items.map((i) => i.company)).toEqual(['A.me']);
    const wild = await request(app).get('/api/applications?q=.*').set(bearer(token));
    expect(wild.body.total).toBe(0);
  });

  test('caps the page size', async () => {
    const token = await registerUser();
    const res = await request(app).get('/api/applications?limit=100000').set(bearer(token));
    expect(res.body.limit).toBe(100);
  });

  test('stats count per stage for the caller only', async () => {
    const alice = await registerUser('alice@example.com');
    const bob = await registerUser('bob@example.com');
    await create(alice, { ...valid, stage: 'oa' });
    await create(alice, { ...valid, stage: 'oa' });
    await create(alice, { ...valid, stage: 'rejected' });
    await create(bob, valid);
    const res = await request(app).get('/api/applications/stats').set(bearer(alice));
    expect(res.body.total).toBe(3);
    expect(res.body.counts).toMatchObject({ oa: 2, rejected: 1, applied: 0 });
  });
});
