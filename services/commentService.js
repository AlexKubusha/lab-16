const Comment = require('../models/Comment');
const AppError = require('../utils/AppError');

exports.getCommentsByArticle = async (articleId) => {
  return await Comment.find({ article: articleId }).populate('user', 'name');
};

exports.createComment = async (data, articleId, userId) => {
  return await Comment.create({
    ...data,
    article: articleId,
    user: userId
  });
};

exports.deleteComment = async (commentId, currentUser) => {
  const comment = await Comment.findById(commentId);
  if (!comment) throw new AppError('Коментар не знайдено', 404);

  // Видаляти може або автор коментаря, або адмін
  if (
    comment.user.toString() !== currentUser._id.toString() &&
    currentUser.role !== 'admin'
  ) {
    throw new AppError('Ви не маєте прав видалити цей коментар', 403);
  }

  await comment.deleteOne();
  return comment;
};