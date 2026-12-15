import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";


async function registerUser(req, res) {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        throw new ApiError(400,"All fields are required!")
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

export { registerUser };