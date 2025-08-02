import React from 'react'

const navbar = () => {
  return (
    <nav className='flex justify-between bg-cyan-500 text-white py-2'>
        <div className="logo">
            <span className="font-bold text-xl mx-9">iTask</span>
        </div>
        <ul className="flex gap-8 mx-9">
            <li className='cursor-pointer hover:font-bold transition-all duration-100'>Your Task</li>
            <li className='cursor-pointer hover:font-bold transition-all duration-100'>Home</li>
        </ul>
    </nav>
      
    
  )
}

export default navbar
