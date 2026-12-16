import { useState } from 'react'
import './App.css'
import PixelBlast from './components/PixelBlast';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <main className='page'>

      <div className='hero'>
        <PixelBlast
        style={{ position: 'absolute', inset: 0 }}/>
        
        <h1>Open one</h1>
        <p>SYNAPSNEX presents</p>
      </div>

    </main>
    </>
  )
}

export default App
