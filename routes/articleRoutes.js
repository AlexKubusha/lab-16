const express = require('express');
const router = express.Router();
const protect = require('../middleware/protect');
const restrictTo = require('../middleware/restrictTo');
const commentRouter = require('./commentRoutes');
const validate = require('../middleware/validate');
const { createArticleSchema } = require('../validators/articleValidators');

const {
getAllArticles, getArticle, createArticle, updateArticle, deleteArticle
} = require('../controllers/articleController');

router.get('/', getAllArticles);
router.get('/:id', getArticle);

router.use('/:articleId/comments', commentRouter);

router.post('/', protect, validate(createArticleSchema), createArticle);
router.put('/:id', protect, updateArticle);

router.delete('/:id', protect, restrictTo('admin'), deleteArticle);

module.exports = router;