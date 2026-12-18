import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, Center } from '@react-three/drei';
import { Suspense } from 'react';
import phoneModel from '../assets/3d_model/open-one.glb?url';

function Phone() {
  const { scene } = useGLTF(phoneModel);

  return (
    <Center>
      <primitive object={scene} scale={0.25} />
    </Center>
  );
}

export default function Phone3D() {
  return (
    <div style={{ width: '100%', height: '400px' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true }}
      >

        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={3} />

        <Suspense fallback={null}>
          <Phone />
        </Suspense>

        <OrbitControls />
      </Canvas>
    </div>
  );
}