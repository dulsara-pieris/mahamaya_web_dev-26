import { Suspense, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF, Center } from '@react-three/drei';
import { Group } from 'three';
import Lights from './Lights';
import phoneModel from '../assets/3d_model/smartphone-reveal.glb?url';

function PhoneModel() {
  const phoneRef = useRef<Group>(null);

  const { scene, animations } = useGLTF(phoneModel);
  const { actions } = useAnimations(animations, phoneRef);

  useEffect(() => {
    const action = actions['Animation'];

    action?.reset().play();

    return () => {
      action?.stop();
    };
  }, [actions]);

  useFrame((state) => {
    if (!phoneRef.current) return;

    const targetX = state.pointer.y * 0.12;
    const targetY = state.pointer.x * 0.18;

    phoneRef.current.rotation.x +=
      (targetX - phoneRef.current.rotation.x) * 0.04;

    phoneRef.current.rotation.y +=
      (targetY - phoneRef.current.rotation.y) * 0.04;
  });

  return (
    <Center>
      <group rotation={[0.25, 1, 0.08]}>
        <group ref={phoneRef}>
          <primitive object={scene} />
        </group>
      </group>
    </Center>
  );
}

export default function PhoneRevealModel() {
  return (
    <>
      <Lights />
      <Suspense fallback={null}>
        <PhoneModel />
      </Suspense>
    </>
  );
}

useGLTF.preload(phoneModel);
