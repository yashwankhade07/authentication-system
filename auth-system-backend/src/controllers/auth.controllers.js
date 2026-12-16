import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import bcrypt from "bcrypt"
import mongoose from "mongoose";
import { generateAccessToken, generateRefreshToken, hashToken } from "../utils/token.utils.js";
import Session from "../models/session.model.js";
import { cookieOptions } from "../constants/auth.constants.js";
import jwt from "jsonwebtoken"


async function registerUser(req, res) {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        throw new ApiError(400, "All fields are required!")
    }

    const isUserAlreadyExists = await User.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (isUserAlreadyExists) {
        throw new ApiError(409, "User already exists!")
    }

    const user = await User.create({
        username: username,
        email: email,
        password: password
    })

    res.status(201).json(
        new ApiResponse(201,
            {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            "User created successfully!"
        )
    )
}

async function loginUser(req, res) {

    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "All fields are required!")
    }

    const user = await User.findOne({
        email
    }).select("+password")

    if (!user) {
        throw new ApiError(401, "Invalid credentials");
    }

    const passwordVerify = await bcrypt.compare(password, user.password)

    if (!passwordVerify) {
        throw new ApiError(401, "Invalid Credentials")
    }

    const sessionId = new mongoose.Types.ObjectId()

    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user, sessionId)
    const hashRefreshToken = hashToken(refreshToken)
    const expiresAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    await Session.create({
        _id: sessionId,
        user: user._id,
        refreshTokenHash: hashRefreshToken,
        expiresAt: expiresAt

    })

    res.cookie(
        "refreshToken",
        refreshToken,
        {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000
        }
    )


    res.status(200).json(
        new ApiResponse(
            200,
            {
                user: {
                    username: user.username,
                    email: user.email,
                    role: user.role
                },
                accessToken

            },
            "logged in successfully!"
        )
    )

}

async function refreshAccessToken(req, res) {

    const refreshToken = req.cookies.refreshToken

    if (!refreshToken) {
        throw new ApiError(401, "refresh Token does not exists")
    }
    let decoded;
    try {
        decoded = jwt.verify(refreshToken,
            process.env.REFRESH_TOKEN_SECRET, { algorithms: ["HS256"] });
    } catch (error) {
        if (
            error instanceof jwt.TokenExpiredError ||
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.NotBeforeError
        ) {
            throw new ApiError(401, "Invalid or expired refresh token");
        }

        throw error;
    }
    const session = await Session.findById(decoded.sid)
    if (!session) {
        throw new ApiError(401, "Unauthorized")
    }
    if (session.expiresAt <= new Date() || session.revokedAt !== null) {
        throw new ApiError(401, "session is expired or session is revoked")
    }
    const hashedToken = hashToken(refreshToken)
    if (hashedToken !== session.refreshTokenHash) {
        throw new ApiError(401, "Unauthorized")
    }
    const user = await User.findById(decoded.id)
    if (!user) {
        throw new ApiError(401, "Unauthorized")
    }
    const access = generateAccessToken(user)
    const refresh = generateRefreshToken(user, session._id)
    const hashedRefresh = hashToken(refresh)
    const newExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const newSession = await Session.findOneAndUpdate(
        {
            _id: session._id,
            user: user._id,
            refreshTokenHash: hashedToken,
            revokedAt: null,
            expiresAt: {
                $gt: new Date()
            }
        },
        {
            $set: {
                refreshTokenHash: hashedRefresh,
                expiresAt: newExpiry

            }
        },
        {
            new: true
        }
    )
    if (!newSession) {
        throw new ApiError(401, "Invalid or expired refresh token");
    }

    res.cookie("refreshToken", refresh, {
        ...cookieOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(200).json(
        new ApiResponse(200,
            {
                user: {
                    username: user.username,
                    email: user.email,
                    role: user.role
                },
                accessToken: access
            },
            "access and refresh token generated successfully"
        )
    )

}

async function logoutUser(req, res) {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        res.clearCookie("refreshToken", cookieOptions);
        return res.status(200).json(
            new ApiResponse(200, {}, "User logged out successfully")
        );
    }
    let decoded;
    try {
        decoded = jwt.verify(refreshToken,
            process.env.REFRESH_TOKEN_SECRET, { algorithms: ["HS256"] });
    } catch (error) {
        if (
            error instanceof jwt.TokenExpiredError ||
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.NotBeforeError
        ) {
            res.clearCookie("refreshToken",cookieOptions)
            return res.status(200).json(
                new ApiResponse(200,{},"Token is Invalid or Expired!")
            )
        }

        throw error;
    }

    const session = await Session.findById(decoded.sid);

    if (!session || session.user.toString() !== decoded.id) {
        throw new ApiError(401, "Invalid credentials")
    }
    

    const hashedRefresh = hashToken(refreshToken)
    if (hashedRefresh !== session.refreshTokenHash) {
        throw new ApiError(401, "Invalid credentials!")
    }
    const updatedSession = await Session.findOneAndUpdate(
        {
            _id: session._id,
            user: decoded.id,
            refreshTokenHash: hashedRefresh,
            revokedAt: null
        },
        {
            $set: {
                revokedAt: new Date()
            }
        },
        { new: true }
    )

    if (!updatedSession) {
        res.clearCookie("refreshToken",cookieOptions)
        return res.status(200).json(
            new ApiResponse(200,{},"session is revoked!")
        )
    }

    res.clearCookie("refreshToken", cookieOptions)
    res.status(200).json(
        new ApiResponse(200, {}, "User logged out successfully")
    )

}


export {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
};