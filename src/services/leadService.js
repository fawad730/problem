const Lead = require('../models/Lead');

const getAllLeads = async (userId, query) => {
  const { page = 1, limit = 10, status, tags, search, sortBy = 'createdAt', sortOrder = 'desc' } = query;

  const filter = { owner: userId, isDeleted: false };

  if (status) {
    filter.status = status;
  }

  if (tags) {
    filter.tags = { $in: Array.isArray(tags) ? tags : [tags] };
  }

  if (search) {
    filter.$text = { $search: search };
  }

  const skip = (page - 1) * limit;

  const total = await Lead.countDocuments(filter);
  const totalPages = Math.ceil(total / limit);

  const leads = await Lead.find(filter)
    .sort({ [sortBy]: sortOrder === 'desc' ? -1 : 1 })
    .skip(skip)
    .limit(Number(limit));

  return {
    leads,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages,
      hasNextPage: page < totalPages,
    },
  };
};

const createLead = async (userId, leadData) => {
  const lead = await Lead.create({
    ...leadData,
    owner: userId,
  });
  return lead;
};

const getLeadById = async (userId, leadId) => {
  const lead = await Lead.findOne({ _id: leadId, owner: userId, isDeleted: false });
  if (!lead) {
    throw new Error('Lead not found');
  }
  return lead;
};

const updateLead = async (userId, leadId, updateData) => {
  const lead = await Lead.findOneAndUpdate(
    { _id: leadId, owner: userId, isDeleted: false },
    updateData,
    { new: true, runValidators: true }
  );

  if (!lead) {
    throw new Error('Lead not found');
  }
  return lead;
};

const softDeleteLead = async (userId, leadId) => {
  const lead = await Lead.findOneAndUpdate(
    { _id: leadId, owner: userId, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!lead) {
    throw new Error('Lead not found');
  }
  return lead;
};

const searchLeads = async (userId, searchTerm) => {
  const leads = await Lead.find({
    owner: userId,
    isDeleted: false,
    $text: { $search: searchTerm },
  });
  return leads;
};

module.exports = {
  getAllLeads,
  createLead,
  getLeadById,
  updateLead,
  softDeleteLead,
  searchLeads,
};
