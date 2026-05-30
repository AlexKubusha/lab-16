const User = require('../models/User');
const AppError = require('../utils/AppError');
const bcrypt = require('bcryptjs');

exports.registerUser = async ({ name, email, password, confirmPassword }) => {
  if (password !== confirmPassword) throw new AppError('Паролі не збігаються', 400);
  
  const existing = await User.findOne({ email });
  if (existing) throw new AppError('Користувач вже існує', 409);

  return await User.create({ name, email, password });
};

exports.loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError('Невірний email або пароль', 401);
  }
  return user;
};