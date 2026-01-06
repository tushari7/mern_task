const mongoose = require("mongoose");

const docSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  fileType: { type: String, enum: ["image", "pdf"], required: true },
  fileUrl: { type: String, required: true }
});

const applicationSchema = new mongoose.Schema(
  {
    personal: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      dob: { type: Date, required: true }
    },
    residentialAddress: {
      street1: { type: String, required: true },
      street2: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true }
    },
    permanentAddress: {
      sameAsResidential: { type: Boolean, default: false },
      street1: { type: String },
      street2: { type: String },
      city: { type: String },
      state: { type: String },
      pincode: { type: String }
    },
    documents: {
      type: [docSchema],
      validate: v => v.length >= 2
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
