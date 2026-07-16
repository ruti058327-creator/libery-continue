
exports.notFoundHandler = (req, res, next) => {
    const error = new Error(`הנתיב ${req.originalUrl} לא נמצא בשרת`);
    error.status = 404;
    next(error); 
};

exports.globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.status || 500;
    const errorResponse = {
        error: {
            message: err.message || "משהו השתבש בשרת",
            type: statusCode >= 500 ? 'server error' : 'client error',
            stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined
        }
    };

    res.status(statusCode).json(errorResponse);
};