
const Joi = require('joi');


const bookSchema = Joi.object({
    name: Joi.string().min(2).required(),
    category: Joi.string().required(),
    price: Joi.number().min(0).required()
});

const userSignUpSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

const userSignInSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
});

const validateRequest = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        
        if (error) {
            const errorMessages = error.details.map(detail => detail.message);
            
            const validationError = new Error(errorMessages.join(', '));
            validationError.status = 400;
            return next(validationError);
        }
        
        next();
    };
};

module.exports = {
    bookSchema,
    userSignUpSchema,
    userSignInSchema,
    validateRequest
};