import Joi from 'joi';
import { PHONE_REGEX } from '../utils/regex.js';

const phone = Joi.string().pattern(PHONE_REGEX)
    .messages({ 'string.pattern.base': 'מספר טלפון ישראלי לא תקין' });

// תיקון: התאמה לשדות החדשים של משתמש
export const signUpSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    email: Joi.string().email().lowercase().required(),
    phone: phone.required(),
    password: Joi.string().min(4).required()            // תיקון: לפחות 4 תווים
});

// תיקון: התחברות לפי מייל
export const signInSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});

export const updateUserSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50),
    email: Joi.string().email().lowercase(),
    phone: phone,
    password: Joi.string().min(4)
}).min(1);                                              // חובה לפחות שדה אחד