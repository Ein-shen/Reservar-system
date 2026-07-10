import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export const Signup= () => {

   
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  // const [username, setUsername] = useState('')

  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Check before sending anything to the server
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    try {
      const res = await api.post('/auth/signup', { username, email, password })
      setUser(res.data)
      navigate(`/dashboard/overview`)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create account. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
     <div className="relative min-h-screen flex items-center justify-center overflow-y-auto py-8 px-4">
           
    
          <div className="relative z-10 bg-white/20 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md">
            <div className="flex flex-col items-center gap-1 mb-4 sm:mb-6">
              <p className="font-bold flex flex-row items-center gap-2 text-sm  sm:text-base">Welcome to reservar system </p>
            </div>
    
            <h1 className="text-xl sm:text-2xlfont-bold mb-4 sm:mb-6 text-center">
              Welcome Back!
            </h1>
    
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="autofill-fix border bg-transparent   rounded-lg px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="autofill-fix border bg-transparent rounded-lg  px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

               <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="autofill-fix border bg-transparent   rounded-lg px-4 py-2   text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
    
              {error && (
                <p className="text-red-300 text-sm text-center" role="alert">
                  {error}
                </p>
              )}
    
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-500 border  hover:bg-blue-600 disabled:opacity-60   py-2 rounded-lg text-sm sm:text-base"
              >
                {loading ? 'Signing up...' : 'Signup'}
              </button>
            </form>
    
            <div className="flex items-center my-3 sm:my-4">
              <hr className="flex-1 " />
              <span className="mx-3 text-gray-300 text-xs sm:text-sm">or</span>
              <hr className="flex-1  " />
            </div>
    
            <button
              type="button"
              className="w-full border    hover:bg-white/20 py-2 rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4 sm:w-5 sm:h-5" alt="Google" />
              Continue with Google
            </button>
    
            <p className="text-center text-xs sm:text-sm  mt-4">
              Don't have an account?{' '}
              <Link to="/login" className="text-blue-300 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
        
  )
}
