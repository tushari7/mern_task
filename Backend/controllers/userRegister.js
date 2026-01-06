const User = require('../models/users');
const { checkRequiredFields, isValidEmail, calculateAge, validateFileType } = require('../helpers/validationHelper');

const userRegister = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      dateOfBirth,
      residentialAddress,
      sameAsResidential,
      permanentAddress,
      documents,
    } = req.body;



    const personalInfoRequired = ['firstName', 'lastName', 'email', 'dateOfBirth'];
    const personalInfoCheck = checkRequiredFields(req.body, personalInfoRequired);

    if (!personalInfoCheck.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
        missingFields: personalInfoCheck.missingFields,
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
      });
    }

    const dob = new Date(dateOfBirth);
    if (isNaN(dob.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date of birth format',
      });
    }

    const age = calculateAge(dob);
    if (age < 18) {
      return res.status(400).json({
        success: false,
        message: 'Minimum age should be 18 years',
      });
    }

    let residentialAddr = residentialAddress;
    let permanentAddr = permanentAddress;
    let docsArray = documents;
    let isSameAsResidential = sameAsResidential;

    if (typeof residentialAddress === 'string') {
      residentialAddr = JSON.parse(residentialAddress);

      console.log(residentialAddr)
    }
    console.log(residentialAddr)
    if (typeof permanentAddress === 'string') {
      permanentAddr = JSON.parse(permanentAddress);
    }
    if (typeof documents === 'string') {
      docsArray = JSON.parse(documents);
    }
    if (typeof sameAsResidential === 'string') {
      isSameAsResidential = sameAsResidential === 'true';
    }

    if (!residentialAddr || !residentialAddr.street1 || !residentialAddr.street2) {
      return res.status(400).json({
        success: false,
        message: 'Residential address (Street 1 and Street 2) is required',
      });
    }

    if (!isSameAsResidential) {
      if (!permanentAddr || !permanentAddr.street1 || !permanentAddr.street2) {
        return res.status(400).json({
          success: false,
          message: 'Permanent address (Street 1 and Street 2) is required when "Same as Residential Address" is not checked',
        });
      }
    }

    if (!docsArray || !Array.isArray(docsArray) || docsArray.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Minimum two documents are required',
      });
    }

    for (let i = 0; i < docsArray.length; i++) {
      const doc = docsArray[i];

      const docRequiredFields = ['fileName', 'fileType', 'filePath'];
      const docCheck = checkRequiredFields(doc, docRequiredFields);

      if (!docCheck.isValid) {
        return res.status(400).json({
          success: false,
          message: `Document ${i + 1} is missing required fields: ${docCheck.missingFields.join(', ')}`,
        });
      }

      if (doc.fileType !== 'image' && doc.fileType !== 'pdf') {
        return res.status(400).json({
          success: false,
          message: `Document ${i + 1}: File type must be either 'image' or 'pdf'`,
        });
      }
    }

    let finalPermanentAddress = {};
    if (isSameAsResidential) {
      finalPermanentAddress = {
        street1: residentialAddr.street1,
        street2: residentialAddr.street2,
      };
    } else {
      finalPermanentAddress = {
        street1: permanentAddr.street1,
        street2: permanentAddr.street2,
      };
    }

    const user = new User({
      firstName,
      lastName,
      email,
      dateOfBirth: dob,
      residentialAddress: {
        street1: residentialAddr.street1,
        street2: residentialAddr.street2,
      },
      sameAsResidential: isSameAsResidential,
      permanentAddress: finalPermanentAddress,
      documents: docsArray,
    });

    const savedUser = await user.save();

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: savedUser._id,
        firstName: savedUser.firstName,
        lastName: savedUser.lastName,
        email: savedUser.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: Object.values(error.errors).map((err) => err.message),
      });
    }

    console.error('Error in userRegister:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message,
    });
  }
};

module.exports = {
  userRegister,
};
