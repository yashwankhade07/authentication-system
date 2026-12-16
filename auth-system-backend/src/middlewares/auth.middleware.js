import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";

//this middleware is used in protected routes where user is already logged in and have to perform there own operations like logout and edit profile

function verifyAccessToken(req,res,next) {

    const authorization = req.headers.authorization;

    if (!authorization) {
        return  next(new ApiError(401,"Invalid credentials"))
    }

    const [bearer, token] = authorization.split(" ")

    if (!bearer || !token) {
        return next(new ApiError(401, "Invalid credentials"));
    }

    if (bearer !== "Bearer") {
        return next(new ApiError(401, "Invalid credentials"));
    }

    try {
        const decoded = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,{
            algorithms: ["HS256"]
        })
    
        req.user = decoded;
        return next();

    } catch (error) {
    next(new ApiError(401, "Invalid or expired access token"));
}


}

export default verifyAccessToken