import { useState } from 'react'
import './App.css'
import PixelBlast from './components/PixelBlast';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PixelBlast />
      <div className='hero'>
        <h1>Open one</h1>
        <p>SYNAPSNEX presents</p>
      </div>
    </>
  )
}

export default App
