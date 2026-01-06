const Joi = require("joi");

exports.applicationSchema = Joi.object({
  personal: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    dob: Joi.date().required()
  }).required(),

  residentialAddress: Joi.object({
    street1: Joi.string().required(),
    street2: Joi.string().allow(""),
    city: Joi.string().required(),
    state: Joi.string().required(),
    pincode: Joi.string().required()
  }),

  permanentAddress: Joi.object({
    sameAsResidential: Joi.boolean(),
    street1: Joi.when("sameAsResidential", {
      is: false,
      then: Joi.string().required(),
      otherwise: Joi.string().allow("")
    }),
    street2: Joi.string().allow(""),
    city: Joi.string().allow(""),
    state: Joi.string().allow(""),
    pincode: Joi.string().allow("")
  }),

  documents: Joi.array().min(2)
});
