import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Registration.css'

const Registration = () => {
    const navigate = useNavigate()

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

                <form className="register-form">

                    <div className="input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                        />
                    </div>

                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Choose a username"
                        />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                        />
                    </div>

                    <div className="input-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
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
