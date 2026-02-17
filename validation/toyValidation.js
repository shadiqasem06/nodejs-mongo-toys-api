const Joi = require("joi");

exports.toySchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  info: Joi.string().min(2).max(2000).required(),
  category: Joi.string().min(2).max(200).required(),
  img_url: Joi.string().allow("").max(1000),
  price: Joi.number().min(1).max(999999).required()
});
