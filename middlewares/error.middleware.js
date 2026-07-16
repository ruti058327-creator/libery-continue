export const notFoundHandler = (req, res, next) => {
    const error = new Error(`הנתיב ${req.originalUrl} לא נמצא בשרת`);
    error.status = 404;
    next(error); 
};

export const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.status || 500;
    const errorType = statusCode >= 500 ? 'server error' : 'client error';

    const errorResponse = {
        error: {
            message: err.message || "משהו השתבש בשרת",
            type: errorType,
            stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined
        }
    };

    res.status(statusCode).json(errorResponse);
};