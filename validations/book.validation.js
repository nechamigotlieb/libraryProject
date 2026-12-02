import Joi from 'joi';
import { CATEGORIES } from '../models/book.model.js';
import { PHONE_REGEX } from '../utils/regex.js';

// בדיקה של מזהה MongoDB: 24 תווים הקסדצימליים
const objectId = Joi.string().hex().length(24);

const authorSchema = Joi.object({
    name: Joi.string().trim().min(2).required(),
    phone: Joi.string().pattern(PHONE_REGEX)
        .messages({ 'string.pattern.base': 'מספר טלפון לא תקין' }),
    email: Joi.string().email().lowercase()
});

// תיקון: התאמה לשדות החדשים של ספר
export const addBookSchema = Joi.object({
    name: Joi.string().trim().min(2).max(20).required(),
    price: Joi.number().min(0).required(),
    categories: Joi.array().items(Joi.string().valid(...CATEGORIES)).unique(), // רק מהרשימה, בלי כפילויות
    author: authorSchema.required()
});

export const updateBookSchema = Joi.object({
    name: Joi.string().trim().min(2).max(20),
    price: Joi.number().min(0),
    categories: Joi.array().items(Joi.string().valid(...CATEGORIES)).unique(),
    author: authorSchema
}).min(1);

// תיקון: bookId (מזהה MongoDB) במקום bookCode
export const borrowSchema = Joi.object({
    userId: objectId.required(),
    bookId: objectId.required()
});