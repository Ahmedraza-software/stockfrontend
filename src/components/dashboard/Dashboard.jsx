import {useEffect, useState, useRef} from 'react'
import { useLocation } from 'react-router-dom'
import axiosInstance from '../../axiosInstance'
import { generatePDF } from './ReportPDF'
import './Dashboard.css'

const Dashboard = () => {
    const location = useLocation()
    const reportRef = useRef()
    const [ticker, setTicker] = useState('')
    const [plot, setPlot] = useState()
    const [ma100, setMA100] = useState()
    const [ma200, setMA200] = useState()
    const [prediction, setPrediction] = useState()
    const [mse, setMSE] = useState()
    const [rmse, setRMSE] = useState()
    const [r2, setR2] = useState()
    const [currentPrice, setCurrentPrice] = useState()
    const [recommendation, setRecommendation] = useState()

    useEffect(()=>{
        const fetchProtectedData = async () =>{
            try{
                const response = await axiosInstance.get('/protected-view/');
            }catch(error){
                console.error('Error fetching data:', error)
            }
        }
        fetchProtectedData();
    }, [])

    useEffect(() => {
        if (location.state?.results) {
            const data = location.state.results
            setTicker(data.ticker)
            setPlot(data.plot_img)
            setMA100(data.plot_100_dma)
            setMA200(data.plot_200_dma)
            setPrediction(data.plot_prediction)
            setMSE(data.mse)
            setRMSE(data.rmse)
            setR2(data.r2)
            setCurrentPrice(data.current_price)
            
            if (data.plot_prediction && data.current_price) {
                const predictedPrice = data.current_price * 1.02
                const priceChange = ((predictedPrice - data.current_price) / data.current_price) * 100
                
                let rec = 'hold'
                if (priceChange > 2) {
                  rec = 'buy'
                } else if (priceChange < -2) {
                  rec = 'sell'
                }
                setRecommendation(rec)
            }
        }
    }, [location.state])

    const handleDownloadPDF = () => {
        generatePDF(ticker, location.state?.results, reportRef.current)
    }

  return (
    <div className='dashboard-container'>
        {prediction && (
            <>
                <div className="prediction-results" ref={reportRef}>
                    <div className="plot-container">
                        {plot && <img src={plot} alt="Stock Price" />}
                    </div>

                    <div className="plot-container">
                        {ma100 && <img src={ma100} alt="100 DMA" />}
                    </div>

                    <div className="plot-container">
                        {ma200 && <img src={ma200} alt="200 DMA" />}
                    </div>

                    <div className="plot-container">
                        {prediction && <img src={prediction} alt="Prediction" />}
                    </div>

                    <div className="metrics">
                        <h4>Model Evaluation</h4>
                        <div className='metrics-grid'>
                            <div className='metric-item'>
                                <span className='metric-label'>Current Price:</span>
                                <span className='metric-value'>${currentPrice?.toFixed(2)}</span>
                            </div>
                            <div className='metric-item'>
                                <span className='metric-label'>Mean Squared Error (MSE):</span>
                                <span className='metric-value'>{mse?.toFixed(4)}</span>
                            </div>
                            <div className='metric-item'>
                                <span className='metric-label'>Root Mean Squared Error (RMSE):</span>
                                <span className='metric-value'>{rmse?.toFixed(4)}</span>
                            </div>
                            <div className='metric-item'>
                                <span className='metric-label'>R-Squared (R²):</span>
                                <span className='metric-value'>{r2?.toFixed(4)}</span>
                            </div>
                            <div className='metric-item'>
                                <span className='metric-label'>Model Accuracy:</span>
                                <span className='metric-value accuracy'>{(r2 * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                    </div>

                    <div className='report-footer'>
                        <p>This report was generated using machine learning (LSTM) model with 100-day and 200-day moving averages.</p>
                        <p>Disclaimer: This is for informational purposes only and not financial advice.</p>
                    </div>
                </div>
            </>
        )}
    </div>
  )
}

export default Dashboard
