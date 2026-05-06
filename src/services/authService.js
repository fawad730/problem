const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');

const register = async (userData) => {
  const { name, email, password } = userData;

  // Check if user exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new Error('User already exists');
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      accessToken: generateAccessToken(user._id),
      refreshToken: generateRefreshToken(user._id),
    };
  } else {
    throw new Error('Invalid user data');
  }
};

const login = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Check if account is locked
  if (user.lockUntil && user.lockUntil > Date.now()) {
    throw new Error(`Account is locked. Try again later.`);
  }

  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    // Increment login attempts
    user.loginAttempts += 1;
    if (user.loginAttempts >= process.env.MAX_LOGIN_ATTEMPTS) {
      user.lockUntil = Date.now() + process.env.LOCK_TIME * 60 * 1000;
      await user.save();
      throw new Error(`Account locked for ${process.env.LOCK_TIME} minutes due to too many failed attempts`);
    }
    await user.save();
    throw new Error('Invalid credentials');
  }

  // Reset login attempts on successful login
  user.loginAttempts = 0;
  user.lockUntil = undefined;
  await user.save();

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    accessToken: generateAccessToken(user._id),
    refreshToken: generateRefreshToken(user._id),
  };
};

module.exports = {
  register,
  login,
};
