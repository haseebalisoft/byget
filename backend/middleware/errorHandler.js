/**
 * Central error handler — keeps responses consistent JSON { message }.
 */
export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = Number(err.statusCode || err.status) || 500;

    if (err.name === 'ValidationError') {
        statusCode = 400;
    }
    if (err.code === 11000) {
        statusCode = 409;
    }

    const message =
        statusCode === 500 && process.env.NODE_ENV === 'production'
            ? 'Something went wrong. Please try again later.'
            : err.message || 'Internal server error';

    if (statusCode >= 500) {
        console.error(err);
    }

    res.status(statusCode).json({ message });
}
