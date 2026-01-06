const { validateFileType } = require('../helpers/validationHelper');
const path = require('path');
const fs = require('fs');

const uploadDocument = async (req, res) => {
  try {
    if (!req.files || !req.files.doc) {
      return res.status(400).json({
        success: false,
        message: 'No file is selected',
      });
    }

    const file = req.files.doc;
    const { fileName, fileType } = req.body;

    if (!fileName || !fileType) {
      return res.status(400).json({
        success: false,
        message: 'File name and file type are required',
      });
    }

    if (fileType !== 'image' && fileType !== 'pdf') {
      return res.status(400).json({
        success: false,
        message: 'File type must be either "image" or "pdf"',
      });
    }

    if (!validateFileType(file.name, fileType)) {
      return res.status(400).json({
        success: false,
        message: `File extension does not match the selected file type (${fileType})`,
      });
    }

    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const uniqueFileName = `${Date.now()}_${file.name}`;
    const filePath = path.join(uploadDir, uniqueFileName);

    await new Promise((resolve, reject) => {
      file.mv(filePath, (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });

    res.status(200).json({
      success: true,
      message: 'File uploaded successfully',
      data: {
        fileName: fileName,
        fileType: fileType,
        filePath: `/uploads/${uniqueFileName}`,
      },
    });
  } catch (error) {
    console.error('Error in uploadDocument:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading file',
      error: error.message,
    });
  }
};

module.exports = {
  uploadDocument,
};
