const errorResponder = (err, request, response, next) => {
    const statusCode = err.statusCode || 500;
    response.header('Content-Type', 'application/json');
    response.status(statusCode).send(err.message);
};

module.exports = { errorResponder };