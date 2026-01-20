import { useEffect } from 'react'
import { useState } from 'react'
function App() {
 
  useEffect(() => {
    getUsers()
  },[])

  async function getUsers() {
    let data = await fetch('http://localhost:3000/')
    data = await data.json()
    console.log(data)
  }
  return (
    <h1>Hello World</h1>
  )
}

export default App
