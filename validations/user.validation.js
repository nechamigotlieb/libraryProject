import Joi from 'joi';                                    

export const signUpSchema = Joi.object({                 
    username: Joi.string()                             
                 .alphanum()                             
                 .min(3).max(30)                         
                 .required(),                             
    email: Joi.string()                                   
              .email()                                   
              .required(),                                // חובה
    password: Joi.string()                                // סיסמה: מחרוזת
        .min(6)                                           // לפחות 6 תווים
        .pattern(/^(?=.*[a-zA-Z])(?=.*\d)/)               // ביטוי רגולרי: חייבת להכיל לפחות אות אחת באנגלית ולפחות ספרה אחת
        .required()                                       // חובה
        .messages({                                       // החלפת הודעת השגיאה של ה-pattern בהודעה מובנת
            'string.pattern.base': 'הסיסמה חייבת להכיל אותיות ומספרים'
        })
});

export const signInSchema = Joi.object({                  // סכמה להתחברות
    username: Joi.string().required(),                    // רק בודקים שנשלח שם משתמש
    password: Joi.string().required()                     // ושנשלחה סיסמה. אין צורך בבדיקות נוספות, הן נעשו בהרשמה
});

export const updateUserSchema = Joi.object({              // סכמה לעדכון משתמש
    email: Joi.string().email(),                          // רשות, אבל אם נשלח, חייב להיות אימייל תקין
    password: Joi.string().min(6)                         // רשות, ואם נשלחה, אותם כללים כמו בהרשמה
              .pattern(/^(?=.*[a-zA-Z])(?=.*\d)/)
}).min(1);                                                // חובה לפחות שדה אחד