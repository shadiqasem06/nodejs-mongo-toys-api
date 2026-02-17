const Joi = require("joi");

const validateRegister = (_reqBody) => {
  const joiSchema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().min(5).max(100).email().required(),
    password: Joi.string().min(6).max(100).required()
  });

  return joiSchema.validate(_reqBody);
};

const validateLogin = (_reqBody) => {
  const joiSchema = Joi.object({
    email: Joi.string().min(5).max(100).email().required(),
    password: Joi.string().min(6).max(100).required()
  });

  return joiSchema.validate(_reqBody);
};

module.exports = { validateRegister, validateLogin };
