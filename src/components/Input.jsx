import {React, useState} from 'react'

function Input({onAdd}) {
    const [txt, setTxt] = useState('')

    const addItem = () => {
      onAdd(txt)
      setTxt('')
    }

  return (
    <div className='font-bold text-lg gap-1.5 h-16 w-100 m-4 mx-auto flex'>
        <input className='flex h-16 w-7xl bg-amber-50 active:bg-gray-100 rounded-lg border-2 border-blue-950 shadow-2xl' type="text" value={txt} onChange={(e) => setTxt(e.target.value)} placeholder='Write Your Todo'/>

        <button className="add bg-violet-500 active:bg-violet-700 border-2 rounded-lg h-12 w-2xs m-2 mx-auto" onClick={addItem}>Add</button>
    </div>
  )
}

export default Input