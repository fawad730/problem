/**
 * Standardized JSON response helper
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Response message
 * @param {Object} data - Response data (optional)
 * @param {Object} pagination - Pagination info (optional)
 */
const sendResponse = (res, statusCode, message, data = {}, pagination = null) => {
  const response = {
    success: statusCode < 400,
    message,
    data,
  };

  if (pagination) {
    response.pagination = pagination;
  }

  return res.status(statusCode).json(response);
};

module.exports = sendResponse;
