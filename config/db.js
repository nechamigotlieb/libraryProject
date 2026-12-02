import 'dotenv/config';                         // טוען את קובץ .env כבר כאן, לפני שקוראים ממנו
                                                // (ב-import, הקובץ הזה רץ לפני הקוד שב-app.js)
import mongoose from 'mongoose';                // ספריית mongoose להתחברות ל-MongoDB

const DB_URI = process.env.MONGO_URI;           // כתובת מסד הנתונים, במשתנה קבוע

export const connectDB = async () => {          // פונקציית ההתחברות, מיוצאת לשימוש ב-app.js
    if (!DB_URI) {                              // אם שכחו להגדיר את הכתובת ב-.env
        console.error('חסרה הגדרת MONGO_URI בקובץ .env');
        process.exit(1);                        // עוצרים את השרת
    }
    try {
        await mongoose.connect(DB_URI);         // התחברות, ומחכים שתסתיים
        console.log('התחברות למסד הנתונים הצליחה');
    } catch (err) {
        console.error('שגיאה בהתחברות למסד הנתונים:', err.message);
        process.exit(1);                        // בלי מסד נתונים אין טעם שהשרת ירוץ
    }
};