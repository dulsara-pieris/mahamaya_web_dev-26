import { useFrame } from '@react-three/fiber'
import { Center, useGLTF } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import { Group } from 'three'
import Lights from './Lights'

import phoneModel from '../assets/3d_model/open-one.glb?url'

function PhoneModel() {
    const ModelRef = useRef<Group>(null)
    const { scene } = useGLTF(phoneModel)   

    useFrame((state, delta) => { 
        if (!ModelRef.current) return

        const phone = ModelRef.current

        const scrollLimit = document.documentElement.scrollHeight - window.innerHeight

        const scrollProgress = scrollLimit > 0
            ? Math.min(Math.max(window.scrollY / scrollLimit, 0), 1)
            : 0

        const limit = (value:number, min = 0, max = 1) =>
            Math.min(Math.max(value, min), max)

        const showProgress = limit((scrollProgress - 0.08)  /  (0.25 - 0.08))
        const rotationProgress = limit((scrollProgress - 0.25) / (0.43 - 0.25))
        const finishProgress = limit((scrollProgress - 0.43) / (0.58  - 0.43))
        const exitProgress = limit((scrollProgress - 0.72) / (0.94 - 0.72))

        const time = state.clock.elapsedTime
        const wobble = Math.sin(rotationProgress * 3.2)
        const idleZ = Math.sin(time * 0.45) * 0.012

        const moveX = 2.1 * exitProgress
        const moveY = -1.8 * (1 - showProgress) +
            Math.sin(time * 0.7) * 0.018 - exitProgress * 0.4
        const targetZ = showProgress * 0.6 - exitProgress * 0.3

        const smooth  =   (current: number, target: number, speed: number) => {
            return current + (target - current) * (1 - Math.exp(-speed * delta))
        }

        phone.position.x  = smooth(phone.position.x, moveX, 3)
        phone.position.y = smooth(phone.position.y, moveY, 5)
        phone.position.z = smooth(phone.position.z, targetZ, 3)

        const idleTilt = Math.sin(time * 0.35) * 0.008   

        const targetRotX =
            idleTilt * (1 - showProgress) +
            0.35 * showProgress * (1 - showProgress) +
            showProgress * 1 +
            wobble * 0.08

        const spinY = 3.2 * rotationProgress

        const targetRotY = rotationProgress > 0   
            ? spinY * (1 - finishProgress) + 6   *  finishProgress
            : idleZ * (1 - showProgress)

        phone.rotation.x = smooth(phone.rotation.x, targetRotX, 3)
        phone.rotation.y = smooth(phone.rotation.y, targetRotY, 3)
        phone.rotation.z = smooth(
            phone.rotation.z,
            idleZ + wobble*0.12,
            3
        )

        const targetScale = 0.25 * (1 - exitProgress) + 0.19 * exitProgress
        const scale = smooth(phone.scale.x, targetScale, 4)

        phone.scale.setScalar(scale)
    })

    return (
        <Center>
            <group ref={ModelRef} scale={0.25}>
                <primitive object={scene} />
            </group>
        </Center>
    )
}

export default function PhoneScene() {
    return (
        <>
            <Lights />
            <Suspense fallback={null}>
                <PhoneModel />
            </Suspense>
        </>
    )
}

useGLTF.preload(phoneModel)
