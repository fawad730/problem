const leadService = require('../services/leadService');
const sendResponse = require('../utils/sendResponse');

const getLeads = async (req, res, next) => {
  try {
    const { leads, pagination } = await leadService.getAllLeads(req.user.id, req.query);
    sendResponse(res, 200, 'Leads fetched successfully', leads, pagination);
  } catch (error) {
    next(error);
  }
};

const createLead = async (req, res, next) => {
  try {
    const lead = await leadService.createLead(req.user.id, req.body);
    sendResponse(res, 201, 'Lead created successfully', lead);
  } catch (error) {
    next(error);
  }
};

const getLead = async (req, res, next) => {
  try {
    const lead = await leadService.getLeadById(req.user.id, req.params.id);
    sendResponse(res, 200, 'Lead fetched successfully', lead);
  } catch (error) {
    next(error);
  }
};

const updateLead = async (req, res, next) => {
  try {
    const lead = await leadService.updateLead(req.user.id, req.params.id, req.body);
    sendResponse(res, 200, 'Lead updated successfully', lead);
  } catch (error) {
    next(error);
  }
};

const deleteLead = async (req, res, next) => {
  try {
    await leadService.softDeleteLead(req.user.id, req.params.id);
    sendResponse(res, 200, 'Lead deleted successfully');
  } catch (error) {
    next(error);
  }
};

const searchLeads = async (req, res, next) => {
  try {
    const leads = await leadService.searchLeads(req.user.id, req.query.q);
    sendResponse(res, 200, 'Search results fetched', leads);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLeads,
  createLead,
  getLead,
  updateLead,
  deleteLead,
  searchLeads,
};
