import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './Counter'
import Counter from './Counter'
import './Counter.css'
import LiveInput from './LiveInput'
import './LiveInput.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <Counter/>
        <br /> <br /> <br /> <br />
        <LiveInput/>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
