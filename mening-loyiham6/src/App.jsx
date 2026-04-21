import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <Card
        bankname='AloqaBank'
        cardname='1234 5678 9012 3456'
        data='12/34'
        cardholder='Bonu Yakubboeva'
        />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
