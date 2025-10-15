"use client"
import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import Particles from "./effects/Particles"
import CentralSphere from "./models/CentralSphere"
import { usePortfolio } from "@/store/usePortfolio"

export default function Orbiter() {
  const { waypoints, setActive } = usePortfolio()
  const camTarget = useRef(new THREE.Vector3(0, 0, 10)).current
  const lookAt = useRef(new THREE.Vector3(0, 0.5, 0)).current
  const defaultCam = useMemo(() => new THREE.Vector3(0, 0, 10), [])
  const speed = 0.08

  useFrame(({ camera }) => {
    camTarget.lerp(defaultCam, speed * 0.25)
    camera.position.copy(camTarget)
    camera.lookAt(lookAt)
  })

  return (
    <>
      <CentralSphere />
      {waypoints.map((w) => (
        <mesh
          key={w.id}
          position={w.position}
          onClick={() => setActive(w.id)}
          onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer" }}
          onPointerOut={() => { document.body.style.cursor = "default" }}
        >
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshBasicMaterial color={w.color ?? "#ffffff"} transparent opacity={0.6} />
        </mesh>
      ))}
      <Particles count={1600} />
      <mesh position={[0,-2.5,0]} rotation={[-Math.PI/2, 0, 0]} receiveShadow>
        <circleGeometry args={[30, 64]} />
        <meshStandardMaterial color={"#0F1120"} />
      </mesh>
    </>
  )
}
