import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Props from './props'
import tulip from'./assets/props/tulip.jpg'
import rose from './assets/props/rose.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <h1>PROPS</h1>
        <div>
          <Props
          rasm={tulip}
          name='tulip'
          type='flower'
          />
        </div>

         <div>
          <Props
          rasm={rose}
          name='rose'
          type='flower'
          />
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
