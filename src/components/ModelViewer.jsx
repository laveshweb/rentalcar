import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useState } from 'react'
import { OrbitControls, Environment, Stage } from '@react-three/drei'

// Model Import
import { Monkey } from './models/Monkey'
import {Chevrolet} from './models/Chevrolet';

//Device Support Checking
const ModelViewer = () => {
    const [WebglSupported, setwebglSupported] = useState(true)
    useEffect(() => {
        try {
            const canvas = document.createElement("canvas")
            const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
            if (!gl) setwebglSupported(false)
        } catch (error) {
            setwebglSupported(false)
        }
    }, [])
    if (!WebglSupported) return <div>
        Sorry, WebGl is not supported on this Device...
    </div>
    return (
        <Canvas camera={{ position: [0.1, 0.1, 0.2], fov: 20 }} gl={{
            antialias: true,
            preserveDrawingBuffer: "high-performance"
        }}
            style={{ width: "100%", height: "100%" }}
            onCreated={({ gl }) => {
                gl.getContext().canvas.addEventListener("webglcontextlost", (e) => {
                    e.preventDefault()
                    alert("Web GL context lost - reload the page")
                })
            }}
        >
            <Suspense fallback={null}>
                <Stage environment="city" intensity={0.6}>
                    {/* Putting Model On Stage */}
                    {/* <Monkey/> */}
                    {/* <Chevrolet/> */}
               
                </Stage>
            </Suspense>
            {/* Lightting */}
            <Environment preset='city' />
            {/* CONTROL */}
            <OrbitControls enableZoom={true}
                eneblePan={false} autoRotate={true}
                autoRotateSpeed={1}
                minDistance={6}
                maxDistance={12}
                maxPolarAngle={Math.PI / 2 - 0.1} />
        </Canvas>
    )
}

export default ModelViewer