import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function BookModel() {
  const { scene } = useGLTF("/Book.glb");
  return <primitive object={scene} scale={6} />;
}

export default function Book3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 3, 5]} intensity={2} />
      <BookModel />
      <OrbitControls enableZoom={false} autoRotate />
    </Canvas>
  );
}
