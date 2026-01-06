// Check required fields
const checkRequiredFields = (fields, requiredFields) => {
  const missingFields = [];

  requiredFields.forEach((field) => {
    if (fields[field] === undefined || fields[field] === null || fields[field] === '') {
      missingFields.push(field);
    }
  });

  return {
    isValid: missingFields.length === 0,
    missingFields,
  };
};

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Calculate age from date of birth
const calculateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

// Validate file type based on extension
const validateFileType = (fileName, expectedType) => {
  if (!fileName) return false;
  
  const extension = fileName.split('.').pop().toLowerCase();
  
  if (expectedType === 'image') {
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
    return imageExtensions.includes(extension);
  } else if (expectedType === 'pdf') {
    return extension === 'pdf';
  }
  
  return false;
};

module.exports = {
  checkRequiredFields,
  isValidEmail,
  calculateAge,
  validateFileType,
};
