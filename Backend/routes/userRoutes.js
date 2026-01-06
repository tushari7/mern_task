const express = require('express');
const router = express.Router();
const { userRegister } = require('../controllers/userRegister');
const { uploadDocument } = require('../controllers/uploadDocument');

router.post('/upload-doc', uploadDocument);
router.post('/register', userRegister);

module.exports = router;
