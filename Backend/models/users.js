const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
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
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  residentialAddress: {
    street1: {
      type: String,
      required: true,
      trim: true,
    },
    street2: {
      type: String,
      required: true,
      trim: true,
    },
  },
  sameAsResidential: {
    type: Boolean,
    default: false,
  },
  permanentAddress: {
    street1: {
      type: String,
      trim: true,
    },
    street2: {
      type: String,
      trim: true,
    },
  },
  documents: [{
    fileName: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      required: true,
      enum: ['image', 'pdf'],
    },
    filePath: {
      type: String,
      required: true,
    },
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
