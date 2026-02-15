import React, { useState } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import './Auth.css'

const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegistration = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    try {
      await axios.post('http://127.0.0.1:8000/api/v1/register/', { username, email, password })
      setSuccess(true)
      setUsername('')
      setEmail('')
      setPassword('')
    } catch (error) {
      setErrors(error.response?.data || {})
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h2 className='auth-title'>register</h2>
        <p className='auth-subtitle'>create your account</p>

        <form onSubmit={handleRegistration} className='auth-form'>
          <div className='form-group'>
            <input 
              type="text" 
              placeholder='username' 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
            {errors.username && <span className='error-text'>{errors.username}</span>}
          </div>

          <div className='form-group'>
            <input 
              type="email" 
              placeholder='email' 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            {errors.email && <span className='error-text'>{errors.email}</span>}
          </div>

          <div className='form-group'>
            <div className='password-input'>
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder='password (min 8 characters)' 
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
            {errors.password && <span className='error-text'>{errors.password}</span>}
          </div>

          {success && <div className='alert alert-success'>registration successful! you can now login.</div>}
          {errors.error && <div className='alert alert-danger'>{errors.error}</div>}

          <button type='submit' className='btn btn-primary btn-block' disabled={loading}>
            {loading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} spin /> registering...
              </>
            ) : (
              'register'
            )}
          </button>
        </form>

        <p className='auth-footer'>
          already have an account? <Link to="/login">login here</Link>
        </p>
      </div>
    </div>
  )
}

export default Register