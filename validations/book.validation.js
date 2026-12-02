import Joi from 'joi';                                    // ייבוא ספריית Joi לבדיקת תקינות נתונים

export const addBookSchema = Joi.object({                 // סכמה (תבנית) שמתארת איך אובייקט של ספר חדש צריך להיראות
    code: Joi.number()                                 
              .integer()                               
              .positive()                               
              .required(),                               
    name: Joi.string()                                 
              .trim()                                   
              .min(2)                                    
              .max(100) .required(),                               
    author: Joi.string().trim().min(2).max(50).required()
});

export const updateBookSchema = Joi.object({            
    name: Joi.string().trim().min(2).max(100),            
    author: Joi.string().trim().min(2).max(50)           
}).min(1);                                              
                                                          

export const borrowSchema = Joi.object({                  
    userId: Joi.number().integer().positive().required(), 
    bookCode: Joi.number().integer().positive().required()
});