export const validate = (schema) =>                    
    (req, res, next) => {                                
    const { error, value } = schema.validate(             
        req.body ?? {},                                   // ה-body שנשלח. אם לא נשלח בכלל (undefined), בודקים אובייקט ריק
        { abortEarly: false }                             // חשוב: לא לעצור בשגיאה הראשונה, אלא לאסוף את כולן (דרישת סעיף 16)
    );

    if (error) {                                          // אם נמצאה לפחות שגיאה אחת
        const err = new Error('הנתונים שנשלחו אינם תקינים'); // יוצרים אובייקט שגיאה עם הודעה כללית
        err.statusCode = 400;                             // 400 = Bad Request, הלקוח שלח נתונים שגויים
        err.details = error.details.map(d => ({           // ממירים את רשימת השגיאות של Joi לרשימה פשוטה וברורה:
            field: d.path.join('.'),                      //   באיזה שדה הייתה השגיאה (למשל "email")
            message: d.message                            //   מה הבעיה (למשל "email must be a valid email")
        }));
        return next(err);                                 // מעבירים את השגיאה ל-middleware השגיאות. return עוצר את המשך הפונקציה
    }

    req.body = value;                                     // אין שגיאות: מחליפים את ה-body בערך המנוקה (למשל אחרי trim)
    next();                                               // ממשיכים לקונטרולר
};