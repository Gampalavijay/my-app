import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Home from './Homepage'
import About from './About'
import Navbar from './Navbar'
import Contact from './Contact'
import Login from './Login'
import './App.css'

 function App() {
  const [count, setCount]= useState(0)

  return (
    <>
      <h1>HUNTING BEGINS</h1>
       <Navbar/>
    </>
      
  )
}


export default App
