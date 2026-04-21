import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react'
import Navbar from './components/Navbar'
import {Home,About,Contact,Courses} from './pages/Pages'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const renderPage = () => {
    switch(currentPage){
      case 'home': return <Home/>
      case 'about': return <About/>
      case 'contact': return <Contact/>
      case 'courses': return <Courses/>
    }
  };

  return (
    <div className='App'>
      <Navbar setPage={setCurrentPage}/>
      <main style={{padding:'20px'}}>
        {renderPage()}
      </main>
      <footer style={{marginTop:'50px',borderTop:'1px solid red'}}>
        2026-yil React o'quv loyihasi
      </footer>
    </div>
  )
}

export default App
