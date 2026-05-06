const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

const LEAD_SOURCES = {
  MANUAL: 'manual',
  SCRAPED: 'scraped',
  IMPORTED: 'imported',
  AI: 'ai',
};

const LEAD_STATUS = {
  NEW: 'new',
  CONTACTED: 'contacted',
  QUALIFIED: 'qualified',
  CONVERTED: 'converted',
  DEAD: 'dead',
};

module.exports = {
  ROLES,
  LEAD_SOURCES,
  LEAD_STATUS,
};
