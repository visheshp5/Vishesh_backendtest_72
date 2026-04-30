const Joi = require('joi');

const subjectUpdateValidation = (data) => {
    const schema = Joi.object({
        price: Joi.number().required(),
        image: Joi.string().allow('', null).optional(),
        teacherName: Joi.string().required(),
        units: Joi.number().required()
    });
    return schema.validate(data);
};

const subjectCreateValidation = (data) => {
    const schema = Joi.object({
        subjectName: Joi.string().required().trim(),
        price: Joi.number().required(),
        image: Joi.string().allow('', null).optional(),
        teacherName: Joi.string().required(),
        units: Joi.number().required()
    });
    return schema.validate(data);
};

module.exports = {
    subjectUpdateValidation,
    subjectCreateValidation
};
