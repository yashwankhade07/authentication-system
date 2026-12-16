import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

const Dashboard = () => {
    const navigate = useNavigate()

    const handleLogout = () => {
        // Logout logic will be implemented here
        navigate('/login')
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-glow glow-one"></div>
            <div className="dashboard-glow glow-two"></div>

            <div className="dashboard-card">

                <div className="dashboard-logo">
                    ✦
                </div>

                <h1>
                    Welcome <span>Back!</span>
                </h1>

                <p>
                    You have successfully logged in.
                    We're glad to have you here.
                </p>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout <span>→</span>
                </button>

            </div>

        </div>
    )
}

export default Dashboard
