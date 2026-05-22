import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";

function FloatingSphere() {
    const mesh = useRef();

    useFrame((state) => {
        mesh.current.rotation.y += 0.01;
        mesh.current.rotation.x += 0.005;
        mesh.current.position.y = Math.sin(state.clock.elapsedTime) * 0.3;
    });

    return (
        <mesh ref={mesh}>
            <sphereGeometry args={[1.5, 64, 64]} />
            <meshStandardMaterial
                color="#4f9cff"
                metalness={0.6}
                roughness={0.2}
            />
        </mesh>
    );
}

export default function ThreeModel() {
    return (
        <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
            <Canvas>
                <ambientLight intensity={0.5} />
                <directionalLight position={[2, 2, 2]} />

                <FloatingSphere />

                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
}