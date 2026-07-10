 

import './index.css'
import { Routes, Route } from 'react-router-dom'


import { Login } from './Authentication/Login'
import { Signin } from './Authentication/Signin'
import { Dashboard } from './Components/Dashboard'
import { Overview } from './Components/Overview'
import { Hero } from './Components/Hero'
import { LandingPage } from './LandingPage/LandingPage'

function App() {


  return (
    <Routes>


      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<Signin />} />

      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="hero" element={<Hero />} />
        <Route path="overview" element={<Overview />} />
      </Route>

    </Routes>





    
  )
}

export default App
