const mongoose = require('mongoose');
const { STAGES, MODES } = require('../constants');

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: String, required: true, trim: true, maxlength: 100 },
    jobUrl: { type: String, required: true, maxlength: 2048 },
    // Hostname only. Used by the browser to look up a logo. The server never fetches it.
    companyDomain: { type: String, default: '', lowercase: true, maxlength: 253 },
    mode: { type: String, enum: MODES, required: true },
    stage: { type: String, enum: STAGES, default: 'applied' },
    appliedOn: { type: Date, default: Date.now },
    notes: { type: String, default: '', maxlength: 1000 },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.user;
        return ret;
      },
    },
  }
);

applicationSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Application', applicationSchema);
