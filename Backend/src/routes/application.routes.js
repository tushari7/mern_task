const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const { createApplication } = require("../controllers/application.controller");

router.post("/", upload.array("files"), createApplication);

module.exports = router;
