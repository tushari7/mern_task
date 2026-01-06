const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (file.mimetype.startsWith("image")) return cb(null, true);
  if (ext === ".pdf") return cb(null, true);

  cb(new Error("Invalid file type"));
};

module.exports = multer({ storage, fileFilter });
