import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";

function Head() {
    return (
        <mesh>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial color="#4f8cff" metalness={0.6} roughness={0.2} />
        </mesh>
    );
}

export default function Avatar3D() {
    return (
        <div className="w-72 h-72">
            <Canvas camera={{ position: [0, 0, 3] }}>
                <ambientLight intensity={1} />
                <directionalLight position={[2, 2, 2]} />
                <Float speed={3} rotationIntensity={1} floatIntensity={2}>
                    <Head />
                </Float>
                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
}