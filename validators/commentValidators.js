const Joi = require('joi');

exports.createCommentSchema = Joi.object({
  text: Joi.string().min(2).max(500).required().messages({
    'string.base': 'Коментар має бути текстом',
    'string.min': 'Коментар має містити мінімум 2 символи',
    'string.max': 'Коментар не може перевищувати 500 символів',
    'any.required': 'Текст коментаря є обов\'язковим полем'
  })
});