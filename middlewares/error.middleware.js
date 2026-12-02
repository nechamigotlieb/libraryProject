export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || 'שגיאת שרת כללית';
    let details = err.details;
    const isDev = process.env.NODE_ENV !== 'production';

    // חדש: שגיאת תקינות של mongoose - מחזירים את כל השגיאות
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = 'הנתונים אינם תקינים';
        details = Object.values(err.errors).map(e => ({ field: e.path, message: e.message }));
    }
    // חדש: מזהה לא תקין (למשל /api/books/123)
    else if (err.name === 'CastError') {
        statusCode = 400;
        message = `ערך לא תקין בשדה ${err.path}`;
    }
    // חדש: ערך כפול בשדה ייחודי (שם ספר / מייל)
    else if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValue || {})[0];
        message = `הערך בשדה ${field} כבר קיים`;
    }

    const response = { error: { message, type: 'server error' } };
    if (details) response.error.details = details;
    if (isDev) response.error.stack = err.stack;

    res.status(statusCode).json(response);
};