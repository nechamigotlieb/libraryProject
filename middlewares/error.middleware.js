export const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || err.status || 500;
    const isDev = process.env.NODE_ENV !== 'production';

    const response = {
        error: {
            message: err.message || 'שגיאת שרת כללית',
            type: 'server error',
            ...(isDev && { stack: err.stack })
        }
    };

    res.status(statusCode).json(response);
};