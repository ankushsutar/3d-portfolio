"use client"
import { Canvas } from "@react-three/fiber"
import { EffectComposer, Bloom } from "@react-three/postprocessing"
import Orbiter from "./Orbiter"
import HeroUI from "@/components/HeroUI"
import ProjectPanel from "@/components/ProjectPanel"

export default function Experience() {
  return (
    <div className="relative h-full w-full">
      <Canvas shadows camera={{ position: [0, 0, 10], fov: 36 }}>
        <color attach="background" args={["#0A0B10"]} />
        <fog attach="fog" args={["#0A0B10", 16, 40]} />
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 0, 0]} color={"#ff1f8b"} intensity={14} distance={8} />
        <directionalLight position={[6, 5, -6]} intensity={0.6} />
        <EffectComposer>
          <Bloom luminanceThreshold={0.35} intensity={0.7} mipmapBlur />
        </EffectComposer>
        <Orbiter />
      </Canvas>

      <HeroUI />
      <ProjectPanel />
    </div>
  )
}
