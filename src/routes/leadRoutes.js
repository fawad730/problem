const express = require('express');
const {
  getLeads,
  createLead,
  getLead,
  updateLead,
  deleteLead,
  searchLeads,
} = require('../controllers/leadController');
const { protect } = require('../middleware/authMiddleware');
const { validate, createLeadValidation, updateLeadValidation } = require('../middleware/validate');

const router = express.Router();

router.use(protect); // Protect all routes

router.get('/', getLeads);
router.post('/', createLeadValidation, validate, createLead);
router.get('/search', searchLeads);
router.get('/:id', getLead);
router.put('/:id', updateLeadValidation, validate, updateLead);
router.delete('/:id', deleteLead);

module.exports = router;
