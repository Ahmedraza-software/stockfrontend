import React, {useContext, useState} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import axios from 'axios'
import {useNavigate, Link} from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)

  const handleLogin = async (e) =>{
    e.preventDefault();
    setLoading(true);
    setError('')

    const userData = {email, password}
    console.log('userData==>', userData);

    try{
      const response = await axios.post('http://127.0.0.1:8000/api/v1/login/', userData)
      localStorage.setItem('accessToken', response.data.access_token)
      localStorage.setItem('refreshToken', response.data.refresh_token)
      console.log('Login successful');
      setIsLoggedIn(true)
      navigate('/dashboard')
    }catch(error){
      console.error('Login error:', error)
      setError(error.response?.data?.error || 'Invalid credentials')
    }finally{
      setLoading(false)
    }
  }
  

  return (
    <>
    <div className='container'>
        <div className="row justify-content-center">
            <div className="col-md-6 bg-light-dark p-5 rounded">
                <h3 className='text-light text-center mb-4'>Login to our Portal</h3>
                <form onSubmit={handleLogin}>
                  <div className='mb-3'>
                    <input type="email" className='form-control' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                    
                    <div className='mb-3'>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type={showPassword ? 'text' : 'password'} 
                          className='form-control' 
                          placeholder='Password' 
                          value={password} 
                          onChange={(e) => setPassword(e.target.value)} 
                          required 
                        />
                        <button
                          type='button'
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#999999'
                          }}
                        >
                          <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                        </button>
                      </div>
                    </div>
                    
                    {error && <div className='text-danger'>{error}</div> }

                    {loading ? (
                      <button type='submit' className='btn btn-info d-block mx-auto' disabled><FontAwesomeIcon icon={faSpinner} spin /> Logging in...</button>
                    ) : (
                      <button type='submit' className='btn btn-info d-block mx-auto'>Login</button>
                    )}
                    
                </form>

                <div className='text-center mt-4'>
                  <p className='text-light'>Don't have an account? <Link to="/register" className='text-info'>Register here</Link></p>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Login