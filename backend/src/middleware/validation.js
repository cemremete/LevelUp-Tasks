const Joi = require('joi');
const validator = require('validator');

// Custom password validator - these requirements might be too strict, consider adjusting
const passwordSchema = Joi.string()
  .min(8)
  .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
  .messages({
    'string.min': 'Password must be at least 8 characters long',
    'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)'
  });

// TODO: Add rate limiting to validation middleware to prevent brute force attacks
// FIXME: Consider moving validation schemas to separate file for better organization

// Sanitize input to prevent injection
function sanitizeInput(input) {
  if (typeof input === 'string') {
    return validator.escape(input.trim());
  }
  return input;
}

// Validation schemas
const schemas = {
  register: Joi.object({
    username: Joi.string()
      .min(3)
      .max(30)
      .pattern(/^[a-zA-Z0-9_]+$/)
      .required()
      .messages({
        'string.pattern.base': 'Username can only contain letters, numbers, and underscores'
      }),
    email: Joi.string()
      .email()
      .required()
      .custom((value, helpers) => {
        if (!validator.isEmail(value)) {
          return helpers.error('string.email');
        }
        return validator.normalizeEmail(value);
      }),
    password: passwordSchema.required()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  createTask: Joi.object({
    title: Joi.string().min(1).max(200).required(),
    description: Joi.string().max(1000).allow('', null),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
    difficulty: Joi.string().valid('easy', 'medium', 'hard', 'epic').default('medium'),
    dueDate: Joi.date().iso().allow(null)
  }),

  updateTask: Joi.object({
    title: Joi.string().min(1).max(200),
    description: Joi.string().max(1000).allow('', null),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent'),
    difficulty: Joi.string().valid('easy', 'medium', 'hard', 'epic'),
    status: Joi.string().valid('pending', 'in_progress', 'completed'),
    dueDate: Joi.date().iso().allow(null)
  }).min(1),

  updateProfile: Joi.object({
    username: Joi.string()
      .min(3)
      .max(30)
      .pattern(/^[a-zA-Z0-9_]+$/),
    avatarUrl: Joi.string().uri().allow('', null)
  }).min(1)
};

// Validation middleware factory
function validate(schemaName) {
  return (req, res, next) => {
    const schema = schemas[schemaName];
    
    if (!schema) {
      console.error(`Validation schema not found: ${schemaName}`);
      return res.status(500).json({ error: 'Validation schema not found' });
    }

    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      // HACK: Using detailed error messages for now, might want to simplify in production
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors 
      });
    }

    // Sanitize validated data
    const sanitized = {};
    for (const [key, val] of Object.entries(value)) {
      sanitized[key] = sanitizeInput(val);
    }

    req.validatedBody = sanitized;
    next();
  };
}

module.exports = {
  validate,
  schemas,
  sanitizeInput
};
