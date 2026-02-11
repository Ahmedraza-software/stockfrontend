import React from 'react'
import './Main.css'

const Main = () => {
  return (
    <div className="main-container">
        <div className='main-content'>
            <h1 className='main-title'>stock prediction app</h1>
            <p className="main-description">This stock prediction application utilizes machine learning techniques, specifically employing Keras, and LSTM model, integrated within the Django framework. It forecasts future stock prices by analyzing 100-day and 200-day moving averages, essential indicators widely used by stock analysts to inform trading and investment decisions.</p>
            <a href="/dashboard" className='main-button'>dashboard</a>
        </div>
    </div>
  )
}

export default Main