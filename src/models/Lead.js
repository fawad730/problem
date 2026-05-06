const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please add a full name'],
      trim: true,
    },
    email: {
      type: String,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    phone: {
      type: String,
    },
    jobTitle: {
      type: String,
    },
    companyName: {
      type: String,
    },
    linkedinUrl: {
      type: String,
      match: [
        /^(https?:\/\/)?([\w\d]+\.)?linkedin\.com\/.*$/,
        'Please add a valid LinkedIn URL',
      ],
    },
    website: {
      type: String,
      match: [
        /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
        'Please add a valid URL',
      ],
    },
    address: {
      type: String,
    },
    city: {
      type: String,
    },
    country: {
      type: String,
    },
    source: {
      type: String,
      enum: ['manual', 'scraped', 'imported', 'ai'],
      default: 'manual',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'converted', 'dead'],
      default: 'new',
    },
    tags: [String],
    notes: {
      type: String,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search
leadSchema.index({ fullName: 'text', email: 'text', companyName: 'text', tags: 'text' });

module.exports = mongoose.model('Lead', leadSchema);
