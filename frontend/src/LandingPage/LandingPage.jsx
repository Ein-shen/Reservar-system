import React from 'react'
import { Link } from 'react-router-dom'

export const LandingPage = () => {
  return (
    <div>
      <header className=''>
        <div className='px-5 py-2 items-center h-16 w-full h-16  border-b-1  flex justify-between bg-blue-300'>

          <h1 className='font-bold text-xl '>
            System-reserve
          </h1>


          <Link 
            to="/signup"
            className='border border-1 rounded-md p-3 items-center text-center font-bold text-sm'>
              Signup
          </Link>
          

        </div>

      </header>
    </div>
  )
}
