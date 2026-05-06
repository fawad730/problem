const authService = require('../services/authService');
const sendResponse = require('../utils/sendResponse');
const { generateAccessToken } = require('../utils/generateToken');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    sendResponse(res, 201, 'User registered successfully', user);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authService.login(email, password);
    sendResponse(res, 200, 'Login successful', user);
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    sendResponse(res, 200, 'User profile fetched', req.user);
  } catch (error) {
    next(error);
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return sendResponse(res, 400, 'Refresh token is required');
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return sendResponse(res, 401, 'Invalid refresh token');
    }

    const accessToken = generateAccessToken(user._id);
    sendResponse(res, 200, 'Token refreshed', { accessToken });
  } catch (error) {
    return sendResponse(res, 401, 'Invalid refresh token');
  }
};

const logout = async (req, res, next) => {
  try {
    // In a real scenario, you might want to blacklist the refresh token
    sendResponse(res, 200, 'Logged out successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
  refreshToken,
  logout,
};
