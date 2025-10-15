"use client"
import * as THREE from "three"
import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"

export default function Particles({ count = 1200 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const temp: { t: number, factor: number, speed: number, x: number, y: number, z: number }[] = []
    for (let i = 0; i < count; i++) {
      temp.push({
        t: Math.random() * 100,
        factor: 20 + Math.random() * 100,
        speed: 0.01 + Math.random() / 200,
        x: -50 + Math.random() * 100,
        y: -50 + Math.random() * 100,
        z: -50 + Math.random() * 100,
      })
    }
    return temp
  }, [count])

  useFrame(() => {
    particles.forEach((p, i) => {
      p.t += p.speed
      const a = Math.cos(p.t) + Math.sin(p.t * 1) / 10
      const b = Math.sin(p.t) + Math.cos(p.t * 2) / 10
      const s = Math.cos(p.t) * 0.15 + 0.1
      dummy.position.set(p.x + a * (p.factor / 5), p.y + b * (p.factor / 5), p.z + b * (p.factor / 5))
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshBasicMaterial color="#E7E9F5" transparent opacity={0.5} />
    </instancedMesh>
  )
}
