import multer from 'multer';                              // ספרייה חיצונית (third-party) לטיפול בהעלאת קבצים
import path from 'path';                                  // מודול מובנה של Node לעבודה עם נתיבים ושמות קבצים

const storage = multer.diskStorage({                      // הגדרה: לשמור את הקבצים על הדיסק
    destination: 'public',                                // באיזו תיקייה לשמור. multer יוצר אותה אם היא לא קיימת
    filename: (req, file, cb) => {                        // פונקציה שקובעת את שם הקובץ. cb = callback שמחזיר את התשובה ל-multer
        const ext = path.extname(file.originalname);      // לוקחים את הסיומת מהשם המקורי (למשל ".jpg")
        cb(null,                                          // null = אין שגיאה
           `${req.params.code}-${Date.now()}${ext}`);     // השם: קוד הספר + חותמת זמן + סיומת, למשל 101-1764684000000.jpg
    }
});

const fileFilter = (req, file, cb) => {                   // פונקציה שמחליטה אם לקבל את הקובץ
    if (file.mimetype.startsWith('image/')) {             // mimetype = סוג הקובץ. תמונות מתחילות ב-"image/" (image/png, image/jpeg...)
        return cb(null, true);                            // true = לקבל את הקובץ
    }
    const err = new Error('ניתן להעלות קבצי תמונה בלבד'); // אחרת: יוצרים שגיאה
    err.statusCode = 400;                                 // עם סטטוס 400
    cb(err);                                              // ומחזירים אותה ל-multer, והקובץ לא יישמר
};

const upload = multer({                                   // יוצרים מופע של multer עם כל ההגדרות:
    storage,                                              //   איפה ובאיזה שם לשמור
    fileFilter,                                           //   אילו קבצים לקבל
    limits: { fileSize: 1024 * 1024 }                     //   גודל מקסימלי: 1024×1024 בייטים = 1 מגה-בייט
});

export const uploadBookImage = (req, res, next) => {      // ה-middleware שמשתמשים בו בניתוב
    upload.single('image')(req, res, (err) => {           // single('image') = קובץ אחד, מהשדה ששמו "image" ב-form-data
                                                          // מריצים אותו ידנית כדי לתפוס את השגיאות שלו כאן
        if (err) {                                        // אם הייתה שגיאה בהעלאה
            if (err instanceof multer.MulterError) {      // אם זו שגיאה של multer עצמו (למשל קובץ גדול מדי)
                err.statusCode = 400;                     // מסמנים אותה כ-400, אחרת היא הייתה מגיעה כ-500
                if (err.code === 'LIMIT_FILE_SIZE') {     // אם הבעיה היא גודל הקובץ
                    err.message = 'גודל הקובץ מוגבל ל-1MB'; // מחליפים להודעה ברורה
                }
            }
            return next(err);                             // מעבירים את השגיאה ל-middleware השגיאות
        }
        next();                                           // הכול תקין: הקובץ נשמר, ו-req.file מכיל את הפרטים שלו
    });
};