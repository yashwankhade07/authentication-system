function errorMiddleware(err,req,res,next) {
    const statusCode = err.statusCode || 500
    const message = err.message || "Internal server error"

    res.status(statusCode).json({
        statusCode: statusCode,
        message: message,
        success: false,
        errors: err.errors || []

    })
}

export default errorMiddleware