import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Input from './components/Input.jsx'
import './App.css'

function App() {
  const [todo, setTodo] = useState([])

  const addTodo = (txt) => {
    if(!txt.trim()) return

    setTodo(prev => [...prev, {id: Math.random(), txt, completed: false}])
  }

  const deleteTodo = (id) => {
    setTodo(prev => prev.filter(todo => todo.id != id))
  }

  const completeTodo = (id) => {
    if(todo.completed === true) return
    setTodo(prev => prev.map(todo => todo.id === id? {...todo, completed: true} : todo))
  }


  return (
    <>
      <div className="body">
        <Navbar/>
          <div className="container mx-auto">
            <Input onAdd={addTodo}/>
            <ul>
              {todo.map(todo => (
                <div className="TodoItems flex gap-5 bg-violet-200 w-[80%] m-3 p-5 rounded-xl shadow-2xl mx-auto" key={todo.id}>
                  
                  <h3 className= {`font-bold text-xl ${todo.completed ? 'text-gray-400 line-through' : ''}`}>{todo.txt}</h3>

                  <button className={`complete  bg-violet-500 active:bg-violet-700 border-1 rounded-lg h-10 w-20 mx-auto ${todo.completed ? 'text-gray-400 line-through' : ''}`} onClick={() => completeTodo(todo.id)}>Complete</button>

                  <button className="delete  bg-violet-500 active:bg-violet-700 border-1 rounded-lg h-10 w-20 mx-auto" onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
                ))}
            </ul>
          </div>
      </div>
    </>
  )
}

export default App
