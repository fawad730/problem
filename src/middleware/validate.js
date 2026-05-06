const { validationResult, body } = require('express-validator');
const sendResponse = require('../utils/sendResponse');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = [];
  errors.array().map((err) => extractedErrors.push({ [err.path]: err.msg }));

  return sendResponse(res, 400, 'Validation Error', { errors: extractedErrors });
};

const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const createLeadValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('email').optional().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('linkedinUrl').optional().isURL().withMessage('Please provide a valid LinkedIn URL'),
  body('website').optional().isURL().withMessage('Please provide a valid URL'),
];

const updateLeadValidation = [
  body('fullName').optional().trim().notEmpty().withMessage('Full name cannot be empty'),
  body('email').optional().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('linkedinUrl').optional().isURL().withMessage('Please provide a valid LinkedIn URL'),
  body('website').optional().isURL().withMessage('Please provide a valid URL'),
  body('phone').optional().trim(),
  body('jobTitle').optional().trim(),
  body('companyName').optional().trim(),
  body('city').optional().trim(),
  body('country').optional().trim(),
  body('status').optional().isIn(['new', 'contacted', 'qualified', 'converted', 'dead']).withMessage('Invalid status'),
  body('notes').optional().trim().isLength({ max: 1000 }).withMessage('Notes cannot exceed 1000 characters'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  createLeadValidation,
  updateLeadValidation,
};
