const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Текст коментаря обов\'язковий'],
    trim: true,
    minlength: 2,
    maxlength: 500
  },
  article: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: { type: Date, default: Date.now }
});

// Унікальний індекс
commentSchema.index({ article: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Comment', commentSchema);