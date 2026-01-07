import React, { useState } from "react";
import { useValidateUser } from "../../components/validations/validation";
import { register, uploadDocument } from "../../api/api_routes";
import { toast } from "react-toastify";


const CandidateForm = () => {
  const { errors, validateRequired, clearErrors } = useValidateUser();
  console.log(errors, errors);


  const initialFormState = {
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    residential: {
      street1: "",
      street2: "",
    },
    permanent: {
      street1: "",
      street2: "",
    },
    sameAsResidential: false,
    documents: [
      { fileName: "", fileType: "", file: null },
      { fileName: "", fileType: "", file: null },
    ],
  };


  const [formData, setFormData] = useState(initialFormState);


  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    clearErrors(name);
    setFormData({ ...formData, [name]: value });
  };

  const handleAddressChange = (type, field, value) => {
    clearErrors(`${type}.${field}`);
    setFormData({
      ...formData,
      [type]: {
        ...formData[type],
        [field]: value,
      },
    });
  };

  const handleSameAddress = (e) => {
    const checked = e.target.checked;
    setFormData({
      ...formData,
      sameAsResidential: checked,
      permanent: checked
        ? { ...formData.residential }
        : { street1: "", street2: "" },
    });
  };


  const handleDocumentChange = (index, field, value) => {
    clearErrors(`documents.${index}.${field}`);

    const updatedDocs = [...formData.documents];
    updatedDocs[index][field] = value;

    setFormData({
      ...formData,
      documents: updatedDocs,
    });
  };


  const addDocument = () => {
    setFormData({
      ...formData,
      documents: [
        ...formData.documents,
        { fileName: "", fileType: "", file: null },
      ],
    });
  };

  const removeDocument = (index) => {
    const updatedDocs = formData.documents.filter((_, i) => i !== index);
    setFormData({ ...formData, documents: updatedDocs });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const isValid = validateRequired(formData);
    if (!isValid) {
      setLoading(false);
      return;
    }

    try {
      const uploadedDocs = [];

      for (let doc of formData.documents) {
        try {
          const res = await uploadDocument(doc.file, doc.fileName, doc.fileType);

          uploadedDocs.push({
            fileName: res.data.data.fileName,
            fileType: res.data.data.fileType,
            filePath: res.data.data.filePath,
          });

        } catch (err) {
          const errorMessage =
            err?.response?.data?.message || "File upload failed";

          toast.error(errorMessage);

          setLoading(false);
          return;
        }
      }

      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        dateOfBirth: formData.dob,
        residentialAddress: formData.residential,
        sameAsResidential: formData.sameAsResidential,
        permanentAddress: formData.permanent,
        documents: uploadedDocs,
      };

      await register(payload);

      toast.success("User registered successfully!");
      setFormData(initialFormState);
      clearErrors();
    } catch (err) {
      console.error("Submit failed:", err);
      const errorMessage =
        err?.response?.data?.message || "Something went wrong";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };



  /* ---------------- UI ---------------- */

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto p-6 bg-white shadow rounded space-y-6"
    >
      <h2 className="text-xl font-semibold text-center">
        MERN STACK MACHINE TEST
      </h2>

      {/* PERSONAL INFO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">
            First Name <span className="text-red-600">*</span>
          </label>
          <input
            name="firstName"
            placeholder="First Name"
            className="border p-2 rounded w-full"
            onChange={handleChange}
            value={formData.firstName}
          />
          {errors.firstName && (
            <span className="text-red-600 text-sm">{errors.firstName}</span>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">
            Last Name <span className="text-red-600">*</span>
          </label>
          <input
            name="lastName"
            placeholder="Last Name"
            className="border p-2 rounded w-full"
            onChange={handleChange}
            value={formData.lastName}
          />
          {errors.lastName && (
            <span className="text-red-600 text-sm">{errors.lastName}</span>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">
            E-mail <span className="text-red-600">*</span>
          </label>
          <input
            name="email"
            placeholder="ex: myname@example.com"
            className="border p-2 rounded w-full"
            onChange={handleChange}
            value={formData.email}
          />
          {errors.email && (
            <span className="text-red-600 text-sm">{errors.email}</span>
          )}
        </div>

        <div>

          <label className="text-sm font-medium">
            Date of Birth <span className="text-red-600">*</span>
          </label>
          <input
            type="date"
            name="dob"
            placeholder="Date of Birth"
            className="border p-2 rounded w-full"
            onChange={handleChange}
            value={formData.dob}
          />
          {errors.dob && (
            <span className="text-red-600 text-sm">{errors.dob}</span>
          )}
        </div>
      </div>

      {/* RESIDENTIAL ADDRESS */}
      <div>
        <h4 className="font-medium mb-2">Residential Address</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">
              <span className="text-gray-500">Street 1</span> <span className="text-red-600">*</span>
            </label>
            <input
              name="residential.street1"
              // placeholder="Street 1"
              className="border p-2 rounded w-full"
              value={formData.residential.street1}
              onChange={(e) =>
                handleAddressChange("residential", "street1", e.target.value)
              }
            />
            {errors["residential.street1"] && (
              <span className="text-red-600 text-sm">
                {errors["residential.street1"]}
              </span>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">
              <span className="text-gray-500">Street 2</span> <span className="text-red-600">*</span>
            </label>
            <input
              name="residential.street2"
              // placeholder="Street 2"
              className="border p-2 rounded w-full"
              value={formData.residential.street2}
              onChange={(e) =>
                handleAddressChange("residential", "street2", e.target.value)
              }
            />
            {/* street2 optional – usually no error */}
          </div>
        </div>
      </div>

      {/* SAME ADDRESS */}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={formData.sameAsResidential}
          onChange={handleSameAddress}
        />
        Same as Residential Address
      </label>

      {/* PERMANENT ADDRESS */}
      <div>
        <h4 className="font-medium mb-2">Permanent Address</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>

            <label className="text-sm font-medium">
              <span className="text-gray-500">Street 1</span>
            </label>

            <input
              name="permanent.street1"
              disabled={formData.sameAsResidential}
              className="border p-2 rounded w-full disabled:bg-gray-100"
              value={formData.permanent.street1}
              onChange={(e) =>
                handleAddressChange("permanent", "street1", e.target.value)
              }
            />
            {!formData.sameAsResidential && errors["permanent.street1"] && (
              <span className="text-red-600 text-sm">
                {errors["permanent.street1"]}
              </span>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">
              <span className="text-gray-500">Street 1</span>
            </label>
            <input
              name="permanent.street2"
              disabled={formData.sameAsResidential}
              className="border p-2 rounded w-full disabled:bg-gray-100"
              value={formData.permanent.street2}
              onChange={(e) =>
                handleAddressChange("permanent", "street2", e.target.value)
              }
            />
          </div>
        </div>
      </div>


      {formData.documents.map((doc, index) => (
        <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">

          {/* file name */}
          <div>
            <label className="text-sm font-medium">
              File Name {index < 2 && <span className="text-red-600">*</span>}
            </label>

            <input
              name={`documents.${index}.fileName`}
              className="border p-2 rounded w-full"
              value={doc.fileName}
              onChange={(e) =>
                handleDocumentChange(index, "fileName", e.target.value)
              }
            />

            {errors[`documents.${index}.fileName`] && (
              <span className="text-red-600 text-sm">
                {errors[`documents.${index}.fileName`]}
              </span>
            )}
          </div>

          {/* file type */}
          <div>
            <label className="text-sm font-medium">
              Type of File {index < 2 && <span className="text-red-600">*</span>}
            </label>

            <select
              className="border p-2 rounded w-full"
              value={doc.fileType}
              onChange={(e) =>
                handleDocumentChange(index, "fileType", e.target.value)
              }
            >
              <option value="">Type of File</option>
              <option value="image">Image</option>
              <option value="pdf">PDF</option>
            </select>

            {errors[`documents.${index}.fileType`] && (
              <span className="text-red-600 text-sm">
                {errors[`documents.${index}.fileType`]}
              </span>
            )}
          </div>

          {/* file */}
          <div>
            <label className="text-sm font-medium">
              Upload Document {index < 2 && <span className="text-red-600">*</span>}
            </label>

            <input
              type="file"
              className="border p-2 rounded w-full"
              onChange={(e) =>
                handleDocumentChange(index, "file", e.target.files[0])
              }
            />

            {errors[`documents.${index}.file`] && (
              <span className="text-red-600 text-sm">
                {errors[`documents.${index}.file`]}
              </span>
            )}
          </div>

          {/* delete button */}
          {index > 1 && (
            <button
              type="button"
              onClick={() => removeDocument(index)}
              className="text-red-600 self-center"
            >
              🗑
            </button>
          )}
        </div>
      ))}

      {/* add button */}
      <button
        type="button"
        onClick={addDocument}
        className="flex items-center gap-2 text-blue-600 mt-2"
      >
        ➕ Add another document
      </button>


      {/* SUBMIT */}
      <div className="text-center">
        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white px-6 py-2 rounded hover:opacity-90"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </form>
  );
};

export default CandidateForm;
