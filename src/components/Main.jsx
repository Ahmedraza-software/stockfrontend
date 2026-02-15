import React from 'react'
import { Link } from 'react-router-dom'
import './Main.css'

const Main = () => {
  return (
    <div className="main-container">
      <div className='main-content'>
        <h1 className='main-title'>stock prediction</h1>
        <p className="main-description">
          predict stock prices using machine learning. our lstm neural network analyzes historical data and moving averages to forecast future trends.
        </p>
        <div className='main-actions'>
          <Link to="/dashboard" className='btn btn-primary'>get started</Link>
          <Link to="/login" className='btn btn-secondary'>login</Link>
        </div>
      </div>
    </div>
  )
}

export default Main