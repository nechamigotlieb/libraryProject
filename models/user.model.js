import mongoose from 'mongoose';
import bcrypt from 'bcrypt';                                  // חדש: ספריית ההצפנה
import { PHONE_REGEX, EMAIL_REGEX } from '../utils/regex.js';

const borrowedBookSchema = new mongoose.Schema({
    code: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    name: { type: String, required: true }
}, { _id: false });

export const userSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'שם הוא חובה'], trim: true },
    email: {
        type: String,
        required: [true, 'מייל הוא חובה'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [EMAIL_REGEX, 'כתובת מייל לא תקינה']
    },
    phone: {
        type: String,
        required: [true, 'טלפון הוא חובה'],
        match: [PHONE_REGEX, 'מספר טלפון ישראלי לא תקין']
    },
    password: {
        type: String,
        required: [true, 'סיסמה היא חובה'],
        minlength: [4, 'הסיסמה חייבת להכיל לפחות 4 תווים']    // הבדיקה רצה על הסיסמה המקורית, לפני ההצפנה
    },
    registeredAt: { type: Date, default: Date.now, immutable: true },
    borrowedBooks: { type: [borrowedBookSchema], default: [] }
});

// חדש: פונקציה שרצה אוטומטית לפני כל שמירה (save / create)
userSchema.pre('save', async function () {               // function רגילה ולא חץ, כדי ש-this יצביע על המשתמש
    if (!this.isModified('password')) return;            // אם הסיסמה לא השתנתה, לא מצפינים שוב (אחרת תוצפן הצפנה של הצפנה)
    this.password = await bcrypt.hash(this.password, 10); // הצפנה. 10 = מספר סבבי ההצפנה (salt rounds), ערך מקובל
});

// חדש: פונקציה סטטית (של המודל, לא של משתמש מסוים) לבדיקת מייל וסיסמה
// מחזירה את המשתמש אם הפרטים נכונים, ו-null אם לא
userSchema.statics.checkPassword = async function (email, password) {
    const user = await this.findOne({ email: email.toLowerCase() }); // this = המודל User
    if (!user) return null;                                          // אין משתמש עם המייל הזה
    const isMatch = await bcrypt.compare(password, user.password);   // משווה סיסמה רגילה לסיסמה המוצפנת
    return isMatch ? user : null;
};

// חדש: עיצוב הערך שחוזר ללקוח (בכל res.json)
userSchema.set('toJSON', {
    versionKey: false,                                   // מסיר את השדה __v
    transform: (doc, ret) => {
        ret.id = ret._id.toString();                     // מוסיף id במקום _id
        delete ret._id;                                  // מסיר את _id
        delete ret.password;                             // מסיר את הסיסמה
        return ret;
    }
});

export const User = mongoose.model('User', userSchema);
