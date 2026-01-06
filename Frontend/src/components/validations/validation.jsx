import { useState } from "react";

export function useValidateUser() {
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };


  const formatFieldName = (key) => {

    return key
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };
const validateRequired = (fields) => {
  let isValid = true;
  const newErrors = {};

  const checkField = (key, value) => {
    const formattedKey = formatFieldName(key);

    if (!value || value.toString().trim() === "") {
      newErrors[key] = `${formattedKey} is required`;
      isValid = false;
    }
  };

  checkField("firstName", fields.firstName);
  checkField("lastName", fields.lastName);
  checkField("email", fields.email);
  checkField("dob", fields.dob);

  if (fields.email && !validateEmail(fields.email)) {
    newErrors.email = "Please enter a valid email address";
    isValid = false;
  }

  checkField("residential.street1", fields.residential.street1);

  if (!fields.sameAsResidential) {
    checkField("permanent.street1", fields.permanent.street1);
  }

  fields.documents.forEach((doc, index) => {
    if (!doc.fileName) {
      newErrors[`documents.${index}.fileName`] = "File name is required";
      isValid = false;
    }
    if (!doc.fileType) {
      newErrors[`documents.${index}.fileType`] = "File type is required";
      isValid = false;
    }
    if (!doc.file) {
      newErrors[`documents.${index}.file`] = "File is required";
      isValid = false;
    }
  });

  setErrors(newErrors);
  return isValid;
};


  const clearErrors = (key) => {
    if (!key) {
      setErrors({});
      return;
    }
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  return { errors, validateRequired, clearErrors, setErrors };
}
