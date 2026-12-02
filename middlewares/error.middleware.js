export const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || err.status || 500;
    const isDev = process.env.NODE_ENV !== 'production';

    const response = {
        error: {
            message: err.message || 'שגיאת שרת כללית',
            type: 'server error'
        }
    };

    // חדש: אם יש רשימת שגיאות (מבדיקת Joi) - מחזירים את כולן
    if (err.details) {
        response.error.details = err.details;
    }

    // stack מוצג רק במצב פיתוח
    if (isDev) {
        response.error.stack = err.stack;
    }

    res.status(statusCode).json(response);
};