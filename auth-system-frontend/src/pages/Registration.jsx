import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Registration.css'
import axios from "axios"

const Registration = () => {
    const navigate = useNavigate()
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [email, setEmail] = useState("")
    async function registerUser(e) {
        e.preventDefault();
        if (password === confirmPassword) {
            const res = await axios.post("http://localhost:8000/api/v1/auth/register",
                {
                    username: userName,
                    email,
                    password
                }
            )
            console.log(res);
            navigate("/login")
            
        }

    }

    return (
        <div className="register-container">

            <div className="register-glow glow-one"></div>
            <div className="register-glow glow-two"></div>

            <div className="register-card">

                <div className="register-header">
                    <div className="register-logo">✦</div>

                    <h1>Create Account</h1>
                    <p>Join us and get started with your account.</p>
                </div>

                <form className="register-form" onSubmit={registerUser}>

                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Choose a username"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="register-btn">
                        Create Account <span>→</span>
                    </button>

                </form>

                <div className="register-footer">
                    Already have an account?

                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </button>
                </div>

            </div>

        </div>
    )
}

export default Registration
