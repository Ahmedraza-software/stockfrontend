import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'
import './Header.css'

const Header = () => {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <header className='header'>
      <div className='header-container'>
        <Link to='/' className='logo'>
          <h1>stock prediction</h1>
        </Link>

        <div className='header-actions'>
          {isLoggedIn ? (
            <button className='btn btn-secondary' onClick={handleLogout}>logout</button>
          ) : (
            <>
              <Link to="/login" className='btn btn-secondary'>login</Link>
              <Link to="/register" className='btn btn-primary'>register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header