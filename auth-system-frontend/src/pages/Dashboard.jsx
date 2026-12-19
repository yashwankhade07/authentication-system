import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'
import axios from 'axios'

const Dashboard = () => {
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            const response = await axios.post(
                'http://localhost:8000/api/v1/auth/logout',
                {},
                {
                    withCredentials: true
                }
            )

            if (response.data.success) {
                navigate('/login')
            }

        } catch (error) {
            console.log(error.response?.data?.message || error.message)
        }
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
