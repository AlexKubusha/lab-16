require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const articleRoutes = require('./routes/articleRoutes');
const AppError = require('./utils/AppError');

const app = express();

// CORS 
app.use(cors({
  origin: function (origin, callback) {
      callback(null, true); 
  },
  credentials: true 
}));

app.use(express.json());
app.use(cookieParser());

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running perfectly!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

// Обробка неіснуючих маршрутів (404)
app.use((req, res, next) => {
    next(new AppError(`Маршрут ${req.originalUrl} не знайдено на цьому сервері`, 404));
});

// Централізований обробник помилок
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  console.error('ПОМИЛКА:', err);
  const message = err.isOperational ? err.message : 'Внутрішня помилка сервера';

  res.status(err.statusCode).json({
    success: false,
    message
  });
});;


// Підключення БД та запуск
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
    })
    .catch(err => console.error('Connection error:', err));