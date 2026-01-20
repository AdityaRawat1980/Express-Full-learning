import React from 'react'
import NavBar from './component/NavBar'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path='/'element={<h1>List Task</h1>}/>
        <Route path='/add' element={<h1>Add Task</h1>}/>
      </Routes>
    </div>
  )
}

export default App
