import jwt from "jsonwebtoken";
import crypto from "node:crypto";

function generateAccessToken(user) {

    const access = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
            algorithm: "HS256"
        }
    )
    return access
}

function generateRefreshToken(user, sessionId) {
    
    const refresh = jwt.sign(
        {
            id: user._id,
            sid: sessionId
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
            algorithm: "HS256"
        }
    )
    return refresh
}

function hashToken(token) {
    
    const hash = crypto.createHash('sha256');
    const hashedToken = hash.update(token);
    return hashedToken.digest("hex")
}

export {
    generateAccessToken,
    generateRefreshToken,
    hashToken
}