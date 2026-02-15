import React, { useContext, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'
import './Auth.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setIsLoggedIn } = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/v1/login/', { email, password })
      localStorage.setItem('accessToken', response.data.access_token)
      localStorage.setItem('refreshToken', response.data.refresh_token)
      setIsLoggedIn(true)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h2 className='auth-title'>login</h2>
        <p className='auth-subtitle'>welcome back</p>

        <form onSubmit={handleLogin} className='auth-form'>
          <div className='form-group'>
            <input 
              type="email" 
              placeholder='email' 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className='form-group'>
            <div className='password-input'>
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder='password' 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
              <button
                type='button'
                className='password-toggle'
                onClick={() => setShowPassword(!showPassword)}
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>
          </div>

          {error && <div className='alert alert-danger'>{error}</div>}

          <button type='submit' className='btn btn-primary btn-block' disabled={loading}>
            {loading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} spin /> logging in...
              </>
            ) : (
              'login'
            )}
          </button>
        </form>

        <p className='auth-footer'>
          don't have an account? <Link to="/register">register here</Link>
        </p>

        <p className='demo-hint'>
          Demo: engrahmedsoft@gmail.com / MyPassword123
        </p>
      </div>
    </div>
  )
}

export default Login