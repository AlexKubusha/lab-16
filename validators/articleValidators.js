const Joi = require('joi');

exports.createArticleSchema = Joi.object({
  title: Joi.string().min(3).max(150).required().messages({
    'string.base': 'Заголовок має бути текстом',
    'string.min': 'Заголовок має містити мінімум 3 символи',
    'string.max': 'Заголовок не може перевищувати 150 символів',
    'any.required': 'Заголовок є обов\'язковим полем'
  }),
  
  content: Joi.string().min(10).required().messages({
    'string.base': 'Контент статті має бути текстом',
    'string.min': 'Контент статті має містити мінімум 10 символів',
    'any.required': 'Контент статті є обов\'язковим полем'
  }),

  tags: Joi.array().items(Joi.string()).min(1).required().messages({
    'array.base': 'Теги мають передаватися у вигляді масиву',
    'array.min': 'Додайте хоча б один тег',
    'string.base': 'Кожен тег у масиві має бути текстом',
    'any.required': 'Поле тегів є обов\'язковим'
  })
});