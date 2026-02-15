import { useEffect, useState, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axiosInstance from '../../axiosInstance'
import { generatePDF } from './ReportPDF'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import Chart from './Chart'
import LineChart from './LineChart'
import { generateChartData, generateMovingAverageData, generatePredictionData } from '../../utils/chartData'
import './Dashboard.css'

const Dashboard = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const reportRef = useRef()
  const [ticker, setTicker] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentPrice, setCurrentPrice] = useState()
  const [mse, setMSE] = useState()
  const [rmse, setRMSE] = useState()
  const [r2, setR2] = useState()
  const [recommendation, setRecommendation] = useState()
  const [chartData, setChartData] = useState(null)
  const [ma100Data, setMA100Data] = useState(null)
  const [ma200Data, setMA200Data] = useState(null)
  const [predictionData, setPredictionData] = useState(null)

  const popularTickers = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'JPM']

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        await axiosInstance.get('/protected-view/')
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }
    fetchProtectedData()
  }, [])

  useEffect(() => {
    if (location.state?.results) {
      const data = location.state.results
      setTicker(data.ticker)
      setCurrentPrice(data.current_price)
      setMSE(data.mse)
      setRMSE(data.rmse)
      setR2(data.r2)
      calculateRecommendation(data.current_price)
      
      // Generate chart data
      const priceChartData = generateChartData(data.current_price)
      const ma100ChartData = generateMovingAverageData(data.current_price, 100)
      const ma200ChartData = generateMovingAverageData(data.current_price, 200)
      const predictionChartData = generatePredictionData(data.current_price)
      
      console.log('Generated chart data:', {
        priceChartData: priceChartData.length,
        ma100ChartData: ma100ChartData.length,
        ma200ChartData: ma200ChartData.length,
        predictionChartData: predictionChartData.length,
      })
      
      setChartData(priceChartData)
      setMA100Data(ma100ChartData)
      setMA200Data(ma200ChartData)
      setPredictionData(predictionChartData)
    }
  }, [location.state])

  const calculateRecommendation = (price) => {
    const predictedPrice = price * 1.02
    const priceChange = ((predictedPrice - price) / price) * 100
    
    let rec = 'hold'
    if (priceChange > 2) {
      rec = 'buy'
    } else if (priceChange < -2) {
      rec = 'sell'
    }
    setRecommendation(rec)
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!ticker.trim()) return
    
    setLoading(true)
    try {
      const response = await axiosInstance.post('/predict/', { ticker })
      setCurrentPrice(response.data.current_price)
      setMSE(response.data.mse)
      setRMSE(response.data.rmse)
      setR2(response.data.r2)
      calculateRecommendation(response.data.current_price)
      
      // Generate chart data
      setChartData(generateChartData(response.data.current_price))
      setMA100Data(generateMovingAverageData(response.data.current_price, 100))
      setMA200Data(generateMovingAverageData(response.data.current_price, 200))
      setPredictionData(generatePredictionData(response.data.current_price))
    } catch (error) {
      if (error.response?.status === 401) {
        alert('Session expired. Please login again.')
        navigate('/login')
      } else if (error.response?.data?.error) {
        alert(`Error: ${error.response.data.error}`)
      } else {
        alert('Failed to fetch prediction. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleTickerClick = async (tickerSymbol) => {
    setTicker(tickerSymbol)
    setLoading(true)
    try {
      const response = await axiosInstance.post('/predict/', { ticker: tickerSymbol })
      setCurrentPrice(response.data.current_price)
      setMSE(response.data.mse)
      setRMSE(response.data.rmse)
      setR2(response.data.r2)
      calculateRecommendation(response.data.current_price)
      
      // Generate chart data
      setChartData(generateChartData(response.data.current_price))
      setMA100Data(generateMovingAverageData(response.data.current_price, 100))
      setMA200Data(generateMovingAverageData(response.data.current_price, 200))
      setPredictionData(generatePredictionData(response.data.current_price))
    } catch (error) {
      if (error.response?.status === 401) {
        alert('Session expired. Please login again.')
        navigate('/login')
      } else if (error.response?.data?.error) {
        alert(`Error: ${error.response.data.error}`)
      } else {
        alert('Failed to fetch prediction. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = () => {
    if (chartData) {
      generatePDF(ticker, { current_price: currentPrice, mse, rmse, r2, ticker }, reportRef.current)
    }
  }

  return (
    <div className='dashboard-container'>
      <div className='dashboard-search-section'>
        <form onSubmit={handleSearch} className='search-form'>
          <input 
            type="text" 
            placeholder='search ticker' 
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
          />
          <button type='submit' className='btn btn-primary' disabled={loading}>
            {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : 'search'}
          </button>
        </form>

        <div className='tickers-section'>
          <p className='tickers-label'>popular tickers</p>
          <div className='tickers-list'>
            {popularTickers.map((tick) => (
              <button 
                key={tick}
                className={`ticker-btn ${ticker === tick ? 'active' : ''}`}
                onClick={() => handleTickerClick(tick)}
              >
                {tick}
              </button>
            ))}
          </div>
        </div>
      </div>

      {chartData ? (
        <>
          <div className='dashboard-header'>
            <div className='ticker-header'>
              <div className='ticker-info-row'>
                <h2 className='ticker-name'>{ticker}</h2>
                {recommendation && (
                  <div className={`recommendation rec-${recommendation}`}>
                    <span className='rec-label'>recommendation:</span>
                    <span className='rec-value'>{recommendation.toUpperCase()}</span>
                  </div>
                )}
              </div>
              <p className='ticker-date'>{new Date().toLocaleDateString()}</p>
            </div>
            <button className='btn btn-secondary' onClick={handleDownloadPDF}>
              download report
            </button>
          </div>

          <div className='prediction-results' ref={reportRef}>
            <div className='charts-grid'>
              {chartData && <Chart data={chartData} title='price chart' />}
              {ma100Data && <LineChart data={ma100Data} title='100-day moving average' color='#ff9800' />}
              {ma200Data && <LineChart data={ma200Data} title='200-day moving average' color='#2196f3' />}
              {predictionData && <LineChart data={predictionData} title='price prediction' color='#28a745' />}
            </div>

            <div className='metrics-section'>
              <h3 className='metrics-title'>model evaluation</h3>
              <div className='metrics-grid'>
                <div className='metric-card'>
                  <span className='metric-label'>current price</span>
                  <span className='metric-value'>${currentPrice?.toFixed(2)}</span>
                </div>
                <div className='metric-card'>
                  <span className='metric-label'>mse</span>
                  <span className='metric-value'>{mse?.toFixed(4)}</span>
                </div>
                <div className='metric-card'>
                  <span className='metric-label'>rmse</span>
                  <span className='metric-value'>{rmse?.toFixed(4)}</span>
                </div>
                <div className='metric-card'>
                  <span className='metric-label'>r² score</span>
                  <span className='metric-value'>{r2?.toFixed(4)}</span>
                </div>
                <div className='metric-card'>
                  <span className='metric-label'>accuracy</span>
                  <span className='metric-value accuracy'>{(r2 * 100).toFixed(2)}%</span>
                </div>
              </div>
            </div>

            <div className='disclaimer'>
              <p>this report uses lstm neural networks with 100-day and 200-day moving averages for analysis.</p>
              <p>disclaimer: for informational purposes only. not financial advice.</p>
            </div>
          </div>
        </>
      ) : loading ? (
        <div className='empty-state'>
          <p><FontAwesomeIcon icon={faSpinner} spin /> loading prediction...</p>
        </div>
      ) : (
        <div className='empty-state'>
          <p>search for a stock ticker to see predictions</p>
        </div>
      )}
    </div>
  )
}

export default Dashboard
