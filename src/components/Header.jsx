import { useContext, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'
import axiosInstance from '../axiosInstance'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import { generatePDF } from './dashboard/ReportPDF'
import './Header.css'

const Header = () => {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()
  const [ticker, setTicker] = useState('')
  const [loading, setLoading] = useState(false)
  const [recommendation, setRecommendation] = useState(null)
  const [dashboardData, setDashboardData] = useState(null)

  const popularTickers = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'JPM']

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedIn(false)
    navigate('/login')
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!ticker.trim()) return
    
    setLoading(true)
    try {
      const response = await axiosInstance.post('/predict/', {
        ticker: ticker
      })
      
      // Calculate recommendation
      if (response.data.current_price) {
        const predictedPrice = response.data.current_price * 1.02
        const priceChange = ((predictedPrice - response.data.current_price) / response.data.current_price) * 100
        
        let rec = 'hold'
        if (priceChange > 2) {
          rec = 'buy'
        } else if (priceChange < -2) {
          rec = 'sell'
        }
        setRecommendation(rec)
        setDashboardData(response.data)
      }
      
      navigate('/dashboard', { state: { results: response.data } })
    } catch (error) {
      console.error('Search error:', error)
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

  const handleTickerClick = (tickerSymbol) => {
    setTicker(tickerSymbol)
  }

  const handleDownloadReport = () => {
    if (dashboardData) {
      generatePDF(ticker, dashboardData, null)
    }
  }

  const isDashboard = location.pathname === '/dashboard'
  const showNavContent = isLoggedIn && isDashboard

  return (
    <nav className='navbar-minimal'>
      <div className='navbar-header'>
        <div className='navbar-header-content'>
          <Link to='/' className='navbar-title-link'>
            <h1 className='navbar-title'>stock prediction app</h1>
          </Link>
          {isLoggedIn && (
            <button className='nav-logout-header' onClick={handleLogout}>logout</button>
          )}
        </div>
      </div>
      
      {showNavContent && (
        <>
          <div className='navbar-content'>
            <div className='navbar-actions'>
              {!isLoggedIn && (
                <>
                  <Link to="/login" className='nav-link'>login</Link>
                  <Link to="/register" className='nav-link'>register</Link>
                </>
              )}
            </div>

            <div className='navbar-divider'></div>

            <form onSubmit={handleSearch} className='navbar-search'>
              <input 
                type="text" 
                className='search-input-nav' 
                placeholder='enter ticker' 
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
              />
              <button type='submit' className='search-btn-nav' disabled={loading}>
                {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : 'search'}
              </button>
            </form>
          </div>

          <div className='popular-tickers'>
            <div className='tickers-row-main'>
              <div className='tickers-section'>
                <p className='popular-label'>popular tickers</p>
                <div className='tickers-container'>
                  {popularTickers.map((tick) => (
                    <button 
                      key={tick}
                      className='ticker-tag'
                      onClick={() => handleTickerClick(tick)}
                    >
                      {tick}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {ticker && (
              <div className='current-ticker-info'>
                <div className='ticker-rec-line'>
                  <p className='current-ticker-text'>{ticker}</p>
                  <div className={`current-ticker-rec rec-${recommendation}`}>
                    <span className='rec-label'>recommend</span>
                    <span className='rec-value'>{recommendation && recommendation.toUpperCase()}</span>
                  </div>
                </div>
                <div className='ticker-date-line'>
                  <div className='date-and-download'>
                    <p className='current-ticker-date-text'>{new Date().toLocaleDateString()}</p>
                    <button className='download-report-btn' onClick={handleDownloadReport}>
                      download report
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </nav>
  )
}

export default Header