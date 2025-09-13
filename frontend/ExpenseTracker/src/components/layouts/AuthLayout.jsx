import React from 'react'
import { Link } from 'react-router-dom'
import image from "../../../../../image/vecteezy_9-thematic-vector-flat-colors-and-editable-symbols-of-time_17122874.jpg"
const AuthLayout = ({ children }) => {
  return (
    // <div className='flex'>
    //   <div className='w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12'>
    //     <h2 className='text-lg font-medium text-black'>Expense Tracker</h2>
    //     {children}
    //   </div>
    // </div>
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500">
      
      {/* Left side - Visual / Branding */}
      <div className="hidden md:flex md:w-1/2 items-center justify-center p-10 relative">
        <div className="absolute top-8 left-8 text-white text-2xl font-bold">💸 Expense Tracker</div>
        <img
          src={image}
          alt="Finance illustration"
          className="w-[400px] h-auto object-cover"
        />
        <p className="text-white mt-6 text-lg text-center max-w-sm">
          Take control of your finances. Track your expenses. Grow your savings.
        </p>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full md:w-1/2 min-h-screen bg-white/90 backdrop-blur-sm flex items-center justify-center p-8">
        <div className="bg-white rounded-xl shadow-lg p-10 w-full max-w-md">
          {children}
          <p className="mt-6 text-center text-sm text-gray-500">
            Go back to <Link to="/" className="text-purple-600 hover:underline">Home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
