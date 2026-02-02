const Joi = require('joi');

// validation schemas
const schemas = {
  register: Joi.object({
    username: Joi.string().min(3).max(50).required()
      .pattern(/^[a-zA-Z0-9_]+$/)
      .messages({
        'string.pattern.base': 'Username can only contain letters, numbers, and underscores'
      }),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(100).required()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  updateProfile: Joi.object({
    username: Joi.string().min(3).max(50)
      .pattern(/^[a-zA-Z0-9_]+$/),
    avatarUrl: Joi.string().uri().allow('', null)
  }),

  createTask: Joi.object({
    title: Joi.string().min(1).max(255).required(),
    description: Joi.string().max(2000).allow('', null),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
    difficulty: Joi.string().valid('easy', 'medium', 'hard', 'epic').default('medium'),
    dueDate: Joi.date().iso().allow(null)
  }),

  updateTask: Joi.object({
    title: Joi.string().min(1).max(255),
    description: Joi.string().max(2000).allow('', null),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent'),
    difficulty: Joi.string().valid('easy', 'medium', 'hard', 'epic'),
    status: Joi.string().valid('pending', 'in_progress', 'completed', 'archived'),
    dueDate: Joi.date().iso().allow(null)
  })
};

// middleware factory
function validate(schemaName) {
  return (req, res, next) => {
    const schema = schemas[schemaName];
    if (!schema) {
      return next(new Error(`Schema ${schemaName} not found`));
    }

    const { error, value } = schema.validate(req.body, { 
      abortEarly: false,
      stripUnknown: true 
    });

    if (error) {
      error.isJoi = true;
      return next(error);
    }

    req.validatedBody = value;
    next();
  };
}

module.exports = { validate, schemas };
