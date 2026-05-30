const jwt = require('jsonwebtoken');
const catchAsync = require('../utils/catchAsync');
const authService = require('../services/authService');
const { registerSchema, loginSchema } = require('../validators/authValidator');
const AppError = require('../utils/AppError');

const generateToken = (id, role) => jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production', 
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000 
};

exports.register = catchAsync(async (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  const user = await authService.registerUser(req.body);
  const token = generateToken(user._id, user.role);

  res.cookie('token', token, cookieOptions);

  res.status(201).json({ success: true, data: { id: user._id, name: user.name, email: user.email, 
    role: user.role, createdAt: user.createdAt  } });
});

exports.login = catchAsync(async (req, res, next) => {
  const { error } = loginSchema.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  const user = await authService.loginUser(req.body);
  const token = generateToken(user._id, user.role);
  res.cookie('token', token, cookieOptions);
  res.status(200).json({ success: true, token, data: { id: user._id, name: user.name, role: user.role } });
});

exports.logout = catchAsync(async (req, res, next) => {
  res.cookie('token', '', { ...cookieOptions, maxAge: 0 });
  res.status(200).json({ success: true, message: 'Вихід виконано успішно' });
});

exports.getMe = catchAsync(async (req, res, next) => {
  res.status(200).json({ success: true, data: req.user });
});