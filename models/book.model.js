import mongoose from 'mongoose';
import { PHONE_REGEX, EMAIL_REGEX } from '../utils/regex.js';

// רשימת הקטגוריות המותרות (משמשת גם את Joi)
export const CATEGORIES = ['ילדים', 'נוער', 'קודש', 'היסטוריה', 'מדע', 'בישול', 'עיון', 'ביוגרפיה'];

// תת-סכמה לפרטי המחבר
const authorSchema = new mongoose.Schema({
    name:  { type: String, required: [true, 'שם המחבר הוא חובה'], trim: true },
    phone: { type: String, match: [PHONE_REGEX, 'מספר טלפון לא תקין'] },
    email: { type: String, trim: true, lowercase: true, match: [EMAIL_REGEX, 'כתובת מייל לא תקינה'] }
}, { _id: false });                             // בלי _id נפרד לאובייקט הפנימי

export const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'שם הספר הוא חובה'],
        trim: true,
        minlength: [2, 'שם הספר חייב להכיל לפחות 2 תווים'],
        maxlength: [20, 'שם הספר יכול להכיל עד 20 תווים'],
        unique: true                            // אי אפשר שני ספרים עם אותו שם
    },
    price: {
        type: Number,
        required: [true, 'מחיר הוא חובה'],
        min: [0, 'המחיר לא יכול להיות שלילי']
    },
    categories: {
        type: [{
            type: String,
            enum: { values: CATEGORIES, message: 'הקטגוריה "{VALUE}" אינה ברשימה' } // רק ערכים מתוך הרשימה
        }],
        default: []
    },
    author: { type: authorSchema, required: [true, 'פרטי המחבר הם חובה'] },
    image: { type: String }                     // שם קובץ התמונה (מההעלאה)
}, { timestamps: true });                       // מוסיף אוטומטית createdAt ו-updatedAt

export const Book = mongoose.model('Book', bookSchema); // המודל: ייווצר אוסף בשם books