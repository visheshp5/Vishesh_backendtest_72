const Joi = require('joi');

const registerValidation = (data) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
        favSubject: Joi.string().required(),
        age: Joi.number().optional(),
        collegeYear: Joi.number().optional()
    });
    return schema.validate(data);
};

const loginValidation = (data) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required()
    });
    return schema.validate(data);
};

module.exports = {
    registerValidation,
    loginValidation
};
