import { useState } from 'react'
import './App.css'
import PixelBlast from './components/PixelBlast';
import Phone from './components/Phone3D';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <main className='page'>

      <div className='hero'>
        <PixelBlast
            variant="square"
            pixelSize={3}
            color="#6c1b68"
            patternScale={2}
            patternDensity={1}
            softness={0.67}
            glow={0.4}
            twinkle={0.25}
            drift={0.2}
            hoverEffect="reveal"
            enableRipples
            edgeFade={0.25}
            accentColor="#B497CF"
            pixelSizeJitter={0}
            smoothing={1}
            speed={0.5
            }
            driftAngle={30}
            hoverRadius={140}
            rippleSpeed={0.3}
            rippleThickness={0.1}
            rippleIntensityScale={1}
            autoRipple={0}
            tiltX={0}
            tiltY={0}
            intro
            lightMode={false}
            
        style={{ position: 'absolute', inset: 0 }}/>
        
        <h1>Open one</h1>
        <p>SYNAPSNEX presents phone with no boundaries</p>
        <Phone />
      </div>

    </main>
    </>
  )
}

export default App
