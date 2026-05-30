const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

const protect = catchAsync(async (req, res, next) => {
  // Отримання токена
  let token = req.cookies.token;

  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
  }

  if (!token) {
    return next(new AppError('Доступ заборонено. Токен відсутній', 401));
  }

  // Верифікація токена
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    // Якщо термін дії токена закінчився
    if (err.name === 'TokenExpiredError') {
      return next(new AppError('Термін дії токена вийшов. Увійдіть знову', 401));
    }
    // Якщо токен пошкоджений або невірний
    if (err.name === 'JsonWebTokenError') {
      return next(new AppError('Невірний токен. Увійдіть знову', 401));
    }
    // Для всіх інших випадків
    return next(new AppError('Помилка авторизації', 401));
  }

  // Пошук користувача за ID з токена
  const user = await User.findById(decoded.id);
  if (!user) {
    return next(new AppError('Користувача, що володіє цим токеном, більше не існує', 401));
  }

  req.user = user;
  next();
});

module.exports = protect;