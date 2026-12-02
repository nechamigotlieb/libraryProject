// חדש: middleware creator - מקבל סכמת Joi ומחזיר middleware שבודק את ה-body
export const validate = (schema) => (req, res, next) => {
    // abortEarly: false - אוסף את כל השגיאות ולא עוצר בראשונה
    const { error, value } = schema.validate(req.body ?? {}, { abortEarly: false });

    if (error) {
        const err = new Error('הנתונים שנשלחו אינם תקינים');
        err.statusCode = 400;
        err.details = error.details.map(d => ({
            field: d.path.join('.'),
            message: d.message
        }));
        return next(err); // שולח את כל השגיאות ל-middleware השגיאות
    }

    req.body = value; // הערכים אחרי ניקוי (למשל trim)
    next();
};