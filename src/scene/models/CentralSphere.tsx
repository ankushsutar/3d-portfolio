"use client"
import * as THREE from "three"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"

export default function CentralSphere() {
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!)
  const mesh = useRef<THREE.Mesh>(null!)

  useFrame((_, dt) => {
    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.3
      mesh.current.rotation.x += dt * 0.1
    }
    if (mat.current) {
      const t = performance.now() * 0.001
      mat.current.emissiveIntensity = 0.6 + Math.sin(t * 1.5) * 0.25
    }
  })

  return (
    <mesh ref={mesh} castShadow>
      <sphereGeometry args={[1.5, 96, 96]} />
      <meshPhysicalMaterial
        ref={mat}
        color="#FFFFFF"
        transmission={0.95}
        roughness={0.06}
        thickness={1.0}
        envMapIntensity={1.0}
        clearcoat={1}
        clearcoatRoughness={0.05}
        emissive={"#ff1f8b"}
        emissiveIntensity={0.7}
      />
    </mesh>
  )
}
