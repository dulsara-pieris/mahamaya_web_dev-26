import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import PhoneScene from '../components/Phone3D';
import HeroTitle from '../components/HeroTitle';
import PixelBlast from '../components/PixelBlast';

function Home() {
  return (
    <>
      <div className="phone-canvas-wrap">
        <Canvas
          className="phone_canvas"
          camera={{ position: [0, 0, 10], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 2]}
        >
          <PhoneScene />
          <Preload all />
        </Canvas>
      </div>
      <div className="background">
        <PixelBlast
          color="#6c1b68"
          accentColor="#B497CF"
          softness={0.67}
          edgeFade={0.25}
          style={{ position: 'absolute', inset: 0 }}
        />
      </div>
      <div className="hero">
        <HeroTitle text="Open One" className="main-text" />
        <p>SYNAPSNEX presents phone with no boundaries</p>
      </div>
      <div className="box-container">
        <div className="box">
          <h1>Open-Source software & Hardware</h1>
          <p>Inspect the schematics, fork the firmware, build it yourself.</p>
        </div>
        <div className="box">
          <h1>Most Customizable commercial phone</h1>
          <p>Swap modules, themes, and components without fighting the OS.</p>
        </div>
        <div className="box">
          <h1>#1 Computer Nerds' Choice</h1>
          <p>Built for people who read datasheets for fun.</p>
        </div>
      </div>
    </>
  );
}

export default Home;
