const mongoose = require('mongoose');

const sellerRegistrationSchema = new mongoose.Schema({
  // --- Project Information ---
  projectName: {
    type: String,
    required: true,
    trim: true,
  },

  // projectLocation stored as string e.g. "Lat: 23.27, Lng: 74.84"
  projectLocation: {
    type: String,
    required: true,
    trim: true,
  },

  // co2Potential from frontend (string, can be empty)
  co2Potential: {
    type: String,
    default: '',
    trim: true,
  },

  // --- Your Details ---
  fullName: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    // match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please fill a valid email address'],
  },

  organization: {
    type: String,
    trim: true,
  },

  phone: {
    type: String,
    required: true,
    trim: true,
  },

  // file & report uploaded (nullable)
  file: {
    type: String,
    default: null,
  },

  report: {
    type: String,
    default: null,
  },

  // location object with lat/lng
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },

  // terms & newsletter
  agree: {
    type: Boolean,
    required: true,
    validate: {
      validator: (v) => v === true,
      message: 'You must agree to the Terms & Conditions.',
    },
  },

  newsletter: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true, // adds createdAt & updatedAt
});

const SellerRegistration = mongoose.model('SellerRegistration', sellerRegistrationSchema);

module.exports = SellerRegistration;
