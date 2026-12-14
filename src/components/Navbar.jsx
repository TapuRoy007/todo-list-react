import React from 'react'

function Navbar() {
  return (
    <nav className='container text-xl flex justify-between bg-blue-950 text-gray-300 p-3'>
        <div className="logo">
            <span className='font-bold text-4xl'>Todo List</span>
        </div>
        <ul className="flex gap-5">
            <li className='cursor-pointer hover:font-bold transition-all'>Option 2</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Option 1</li>
        </ul>
    </nav>
  )
}

export default Navbar