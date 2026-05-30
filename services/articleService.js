const Article = require('../models/Article');
const AppError = require('../utils/AppError');

exports.getAllArticles = async (queryStr) => {
  // Фільтрація
  const queryObj = { ...queryStr };
  const excludedFields = ['page', 'sort', 'limit', 'fields'];
  excludedFields.forEach(el => delete queryObj[el]);

  let query = Article.find(queryObj);

  // Пагінація
  const page = queryStr.page * 1 || 1;    
  const limit = queryStr.limit * 1 || 10;
  const skip = (page - 1) * limit;

  query = query.skip(skip).limit(limit);

  const articles = await query.populate('createdBy', 'name');
  return articles;
};

exports.getArticleById = async (id) => {
  const article = await Article.findById(id).populate('createdBy', 'name');
  if (!article) throw new AppError('Статтю не знайдено', 404);
  return article;
};

exports.createArticle = async (data, userId) => {
  return await Article.create({ ...data, createdBy: userId });
};

exports.updateArticle = async (id, data, currentUser) => {
  const article = await Article.findById(id);
  if (!article) throw new AppError('Статтю не знайдено', 404);

  // Перевірка власника або адміна
  if (article.createdBy.toString() !== currentUser._id.toString() && currentUser.role !== 'admin') {
    throw new AppError('Ви не маєте прав редагувати цей запис', 403);
  }

  Object.assign(article, data);
  await article.save();
  return article;
};

exports.deleteArticle = async (id) => {
  const article = await Article.findByIdAndDelete(id);
  if (!article) throw new AppError('Статтю не знайдено', 404);
  return article;
};