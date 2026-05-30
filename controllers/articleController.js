const articleService = require('../services/articleService');
const catchAsync = require('../utils/catchAsync');

// GET - Отримання всіх статей 
exports.getAllArticles = catchAsync(async (req, res, next) => {
  const articles = await articleService.getAllArticles(req.query);

  res.status(200).json({success: true, results: articles.length, data: articles});
});

// GET - Окрему статтю
exports.getArticle = catchAsync(async (req, res, next) => {
  const article = await articleService.getArticleById(req.params.id);
  res.status(200).json({ success: true, data: article });
});

// POST - Створення
exports.createArticle = catchAsync(async (req, res, next) => {
  const article = await articleService.createArticle(req.body, req.user._id);
  res.status(201).json({ success: true, data: article });
});

// PUT - Оновлення
exports.updateArticle = catchAsync(async (req, res, next) => {
  const article = await articleService.updateArticle(req.params.id, req.body, req.user);
  res.status(200).json({ success: true, data: article });
});

// DELETE - Видалення
exports.deleteArticle = catchAsync(async (req, res, next) => {
  await articleService.deleteArticle(req.params.id);
  res.status(200).json({ success: true, message: 'Статтю видалено'});
});