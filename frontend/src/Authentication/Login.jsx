import React from 'react'

export const Login = () => {
  return (
    <div className=' w-full'>
      <div className='flex flex-col justify-center border border-1 '>
        <h1 className='font-bold text-lg'>
          Login
        </h1>

        <form>

          <input 
           placeholder='Email'

           className='border border-1 w-full p-2 rounded-md'
           type="
          " />

          <input 
           placeholder='Password'

           className='border border-1 w-full p-2 rounded-md'
           type="
          " />

          <button className='border border-1 rounded-md w-full p-2 '>

            Login
          </button>
        </form>

      </div>
    </div>
  )
}
