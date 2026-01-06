const Application = require("../models/Application");
const isAdult = require("../utils/age");
const { applicationSchema } = require("../validations/application.validation");

exports.createApplication = async (req, res) => {
  try {
    const body = JSON.parse(req.body.data);

    const { error } = applicationSchema.validate(body);
    if (error) return res.status(400).json({ message: error.message });

    if (!isAdult(body.personal.dob)) {
      return res.status(400).json({ message: "Minimum age must be 18" });
    }

    if (!req.files || req.files.length < 2) {
      return res.status(400).json({ message: "Minimum two documents required" });
    }

    const documents = req.files.map(file => ({
      fileName: file.originalname,
      fileUrl: `/uploads/${file.filename}`,
      fileType: file.mimetype.includes("pdf") ? "pdf" : "image"
    }));

    const app = await Application.create({
      ...body,
      documents
    });

    res.status(201).json({ success: true, data: app });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
