const request = require('supertest');
const app = require('../../src/app');

exports.registerUser = async (email = 'student@example.com', password = 'correct-horse-9') => {
  const res = await request(app).post('/api/auth/register').send({ email, password });
  return res.body.token;
};

exports.bearer = (token) => ({ Authorization: `Bearer ${token}` });
