import { Canvas } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

export default function ParticleBackground() {

  const particles = Array.from(
    { length: 5000 },
    () => [
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
    ]
  );

  return (
    <div className="fixed inset-0 -z-10">

      <Canvas>

        <Points positions={particles.flat()}>

          <PointMaterial
            transparent
            size={0.05}
            sizeAttenuation
          />

        </Points>

      </Canvas>

    </div>
  );
}