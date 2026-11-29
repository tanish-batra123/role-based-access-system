export const errorMiddleware = (err, req, res, next) => {
    console.log(err.message);

    res.status(500).json({
        success: false,
        message: err.message
    });
};