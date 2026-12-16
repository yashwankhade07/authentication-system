import React from 'react'
import './Login.css'

const Login = () => {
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

        <form className="login-form">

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
              placeholder="Enter your password"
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
          Don't have an account? <a href="#">Sign up</a>
        </div>

      </div>
    </div>
  )
}

export default Login
