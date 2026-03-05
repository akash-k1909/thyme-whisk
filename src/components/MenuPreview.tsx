"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

const menuItems = [
    {
        name: "Truffle Mushroom Pasta",
        description: "Handmade fettuccine, creamy truffle sauce, aged parmesan",
        price: "₹650",
        position: [-2.5, 1, 0] as [number, number, number],
        rotation: [0, 0.2, 0] as [number, number, number],
        delay: 0,
    },
    {
        name: "Paneer Steak",
        description: "Grilled cottage cheese, herb mash, roasted vegetables, pepper jus",
        price: "₹550",
        position: [2.5, 0.5, -1] as [number, number, number],
        rotation: [0, -0.2, 0] as [number, number, number],
        delay: 0.2,
    },
    {
        name: "Loaded Nachos",
        description: "Crispy tortillas, double melted cheese, jalapenos, fresh salsa, sour cream",
        price: "₹450",
        position: [-1.5, -1.5, 1] as [number, number, number],
        rotation: [-0.1, 0.3, 0] as [number, number, number],
        delay: 0.4,
    },
    {
        name: "Signature Mocktails",
        description: "Tropical fruit blends with mint, citrus, and sparkling soda",
        price: "₹350",
        position: [1.8, -1, 1.5] as [number, number, number],
        rotation: [0.1, -0.3, 0] as [number, number, number],
        delay: 0.6,
    },
];

function FloatingCard({ item }: { item: typeof menuItems[0] }) {
    const [hovered, setHovered] = useState(false);
    const meshRef = useRef<THREE.Group>(null);

    // Smoothly interpolate scale and rotation based on hover
    useFrame((state, delta) => {
        if (meshRef.current) {
            const targetScale = hovered ? 1.2 : 1;
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);

            // On hover, we subtly face the camera
            if (hovered) {
                const targetRotation = new THREE.Euler(0, 0, 0);
                // We do a simple lerp for the y rotation to slightly face forward
                meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, delta * 4);
                meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, delta * 4);
            } else {
                // Return to original rotation
                meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, item.rotation[1], delta * 2);
                meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, item.rotation[0], delta * 2);
            }
        }
    });

    return (
        <Float
            speed={2}
            rotationIntensity={hovered ? 0 : 0.5}
            floatIntensity={hovered ? 0.2 : 1.5}
        >
            <group
                ref={meshRef}
                position={item.position}
                rotation={item.rotation}
            >
                {/* Invisible mesh to catch pointer events easily over a larger area */}
                <mesh
                    onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
                    onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
                    visible={false}
                >
                    <planeGeometry args={[3.2, 4.2]} />
                    <meshBasicMaterial />
                </mesh>

                <Html
                    transform
                    occlude="blending"
                    style={{
                        transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                        opacity: 1,
                        pointerEvents: 'none', // let the invisible mesh handle events to avoid html flickering
                    }}
                >
                    <div
                        className={`
              w-72 h-96 rounded-2xl p-6 flex flex-col justify-end relative overflow-hidden
              transition-all duration-500 border border-white/10
              ${hovered
                                ? 'bg-[#0B0B0B]/90 backdrop-blur-xl shadow-[0_0_40px_rgba(200,155,60,0.4)] border-[#C89B3C]/50'
                                : 'bg-[#1a1a1a]/40 backdrop-blur-md shadow-2xl'}
            `}
                    >
                        {/* Glowing accent line top */}
                        <div className={`absolute top-0 left-0 right-0 h-1 transition-all duration-500 ${hovered ? 'bg-[#C89B3C] shadow-[0_0_10px_#C89B3C]' : 'bg-transparent'}`} />

                        <div className={`transition-all duration-500 transform ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-80'}`}>
                            <h3 className={`text-2xl font-heading mb-2 ${hovered ? 'text-[#C89B3C]' : 'text-white'}`}>
                                {item.name}
                            </h3>

                            <div className={`overflow-hidden transition-all duration-500 ${hovered ? 'max-h-32 opacity-100 mt-3' : 'max-h-0 opacity-0'}`}>
                                <p className="text-gray-300 text-sm font-body leading-relaxed border-l-2 border-[#7A5C3E] pl-3">
                                    {item.description}
                                </p>
                                <p className="text-[#C89B3C] font-heading text-xl mt-4">
                                    {item.price}
                                </p>
                            </div>
                        </div>

                        {/* Minimalist expand icon */}
                        <div className={`absolute top-4 right-4 transition-all duration-500 ${hovered ? 'rotate-180 opacity-0' : 'opacity-50'}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                        </div>
                    </div>
                </Html>
            </group>
        </Float>
    );
}

function Scene() {
    const groupRef = useRef<THREE.Group>(null);

    // Slowly rotate the entire menu scene
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;

            // Add a slight parallax effect based on mouse
            const targetX = (state.pointer.x * Math.PI) / 20;
            const targetY = (state.pointer.y * Math.PI) / 20;
            groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.02;
            groupRef.current.rotation.z += (-targetX - groupRef.current.rotation.z) * 0.02;
        }
    });

    return (
        <group ref={groupRef}>
            {menuItems.map((item, index) => (
                <FloatingCard key={index} item={item} />
            ))}
        </group>
    );
}

export default function MenuPreview() {
    return (
        <section id="menu" className="relative w-full h-screen bg-[#0B0B0B] overflow-hidden">

            {/* Title Header Overlay */}
            <div className="absolute top-16 md:top-24 w-full text-center z-20 pointer-events-none">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[#7A5C3E] font-medium tracking-[0.3em] uppercase text-xs md:text-sm mb-4 block"
                >
                    Discover
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-heading font-bold text-white mb-2 drop-shadow-lg"
                    style={{ textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}
                >
                    The Menu
                </motion.h2>
            </div>

            {/* 3D Canvas */}
            <div className="absolute inset-0 z-10 cursor-crosshair">
                <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

                    <Scene />

                    <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2} far={4} color="#C89B3C" />
                    <Environment preset="city" />
                </Canvas>
            </div>

            {/* Gradient overlays to blend sections */}
            <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-[#0B0B0B] to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#0B0B0B] to-transparent z-10 pointer-events-none" />
        </section>
    );
}
