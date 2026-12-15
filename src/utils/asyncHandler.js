function asyncHandler(asyncController) {
    return (req, res, next) => {

        asyncController(req,res,next)
        .catch(error => next(error))
    }
}

export default asyncHandler