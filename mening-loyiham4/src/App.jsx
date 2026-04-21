import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Header'
import Footer from './Footer'
import UserCard from './UserCard'
import tulip from './assets/props/tulip.jpg'
function App() {

  return (
   <div>
    <Header/>
    <h1>Hello World</h1>
    <div>
      <UserCard
      rasm={tulip}
      ism='tulip'
      kasb='flower'
      />
    </div>
    <Footer/>
   </div>
  )
}

export default App
