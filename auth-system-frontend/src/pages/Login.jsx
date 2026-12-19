import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
import axios from 'axios';
import Dashboard from './Dashboard';

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const handleLogin = async (e) => {
        e.preventDefault();
        const response = await axios.post("http://localhost:8000/api/v1/auth/login",
            {
                email: email,
                password: password
            }
        )
        console.log(response);
        if (response.data.success === true) {
            navigate("/dashboard")
        }
        
    }
    return (
        <div className="login-container">
            <div className="login-glow glow-one"></div>
            <div className="login-glow glow-two"></div>

            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">✦</div>
                    <h1>Welcome Back</h1>
                    <p>Enter your credentials to access your account.</p>
                </div>

                <form className="login-form" onSubmit={handleLogin}>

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
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="login-options">
                        <label className="remember">
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <a href="#">Forgot password?</a>
                    </div>

                    <button type="submit" className="login-btn">
                        Login <span>→</span>
                    </button>

                </form>

                <div className="login-footer">
                    Don't have an account? <a href="/register">Sign up</a>
                </div>

            </div>
        </div>
    )
}

export default Login
