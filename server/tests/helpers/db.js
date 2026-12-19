const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
require('../../src/models/User');
require('../../src/models/Application');

let mongod;

exports.connect = async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  // Build indexes up front so the unique email index exists before the first test.
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
};

exports.clear = async () => {
  await Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));
};

exports.close = async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
};
