"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function AbstractDish() {
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Gentle, continuous rotation
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;

            // Dynamic response to mouse position
            const targetX = (state.pointer.x * Math.PI) / 8;
            const targetY = (state.pointer.y * Math.PI) / 8;

            meshRef.current.rotation.x += (targetY - meshRef.current.rotation.x) * 0.05;
            meshRef.current.rotation.z += (-targetX - meshRef.current.rotation.z) * 0.05;
        }
    });

    return (
        <group ref={meshRef}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={1.5}>
                {/* Base Plate */}
                <mesh receiveShadow position={[0, -0.5, 0]}>
                    <cylinderGeometry args={[2.5, 2, 0.1, 64]} />
                    <meshStandardMaterial color="#0B0B0B" metalness={0.9} roughness={0.1} />
                </mesh>

                {/* The "Dish" - Glowing complex geometry */}
                <mesh position={[0, 0.4, 0]} castShadow>
                    <torusKnotGeometry args={[0.8, 0.25, 128, 32]} />
                    <meshPhysicalMaterial
                        color="#C89B3C"
                        emissive="#7A5C3E"
                        emissiveIntensity={0.5}
                        roughness={0.1}
                        metalness={1}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                    />
                </mesh>

                {/* Floating garnish / glowing accents */}
                {Array.from({ length: 8 }).map((_, i) => {
                    const angle = (i / 8) * Math.PI * 2;
                    const radius = 1.6;
                    return (
                        <mesh
                            key={i}
                            position={[
                                Math.cos(angle) * radius,
                                Math.sin(angle * 3) * 0.2 + 0.2,
                                Math.sin(angle) * radius
                            ]}
                        >
                            <sphereGeometry args={[0.08, 16, 16]} />
                            <meshStandardMaterial
                                color="#F5F5F5"
                                emissive="#F5F5F5"
                                emissiveIntensity={1.2}
                                toneMapped={false}
                            />
                        </mesh>
                    );
                })}
            </Float>
        </group>
    );
}

function SteamParticles() {
    const particlesRef = useRef<THREE.Points>(null);
    const particleCount = 200;

    const { positions, velocities, phases } = useMemo(() => {
        const p = new Float32Array(particleCount * 3);
        const v = [];
        const ph = [];
        for (let i = 0; i < particleCount; i++) {
            p[i * 3] = (Math.random() - 0.5) * 1.5;
            p[i * 3 + 1] = Math.random() * 2;
            p[i * 3 + 2] = (Math.random() - 0.5) * 1.5;

            v.push({
                y: 0.005 + Math.random() * 0.015,
                x: (Math.random() - 0.5) * 0.005
            });
            ph.push(Math.random() * Math.PI * 2);
        }
        return { positions: p, velocities: v, phases: ph };
    }, []);

    useFrame((state) => {
        if (particlesRef.current) {
            const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
            const time = state.clock.elapsedTime;

            for (let i = 0; i < particleCount; i++) {
                posArray[i * 3 + 1] += velocities[i].y;
                posArray[i * 3] += Math.sin(time + phases[i]) * 0.002 + velocities[i].x;
                posArray[i * 3 + 2] += Math.cos(time + phases[i]) * 0.002;

                if (posArray[i * 3 + 1] > 3) {
                    posArray[i * 3] = (Math.random() - 0.5) * 1.5;
                    posArray[i * 3 + 1] = 0;
                    posArray[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
                }
            }
            particlesRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particleCount}
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.06}
                color="#ffffff"
                transparent
                opacity={0.15}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}

export default function Hero() {
    return (
        <section id="home" className="relative w-full h-screen overflow-hidden bg-[#0B0B0B] flex items-center justify-center">
            {/* 3D Canvas Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 2.5, 7], fov: 45 }} dpr={[1, 2]}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[5, 10, 5]} angle={0.25} penumbra={1} intensity={2} castShadow color="#ffffff" />
                    <pointLight position={[-5, -5, -5]} intensity={1.5} color="#C89B3C" />
                    <pointLight position={[0, 2, 0]} intensity={1.5} color="#7A5C3E" distance={5} />

                    <AbstractDish />
                    <SteamParticles />

                    {/* We use a preset environment to give realistic reflections to our PBR materials */}
                    <Environment preset="night" />
                </Canvas>
            </div>

            {/* HTML Overlay text */}
            <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none text-center px-4 w-full h-full bg-gradient-to-b from-[#0B0B0B]/40 via-transparent to-[#0B0B0B]">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-7xl lg:text-9xl font-heading text-white mb-6 drop-shadow-2xl leading-none"
                    style={{ textShadow: "0 0 50px rgba(200, 155, 60, 0.4)" }}
                >
                    THYME & WHISK
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                    className="text-lg md:text-2xl font-body text-[#C89B3C] tracking-[0.3em] uppercase"
                >
                    Where Flavor Meets Art
                </motion.p>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pointer-events-none z-10"
            >
                <span className="text-[10px] md:text-xs font-body tracking-[0.2em] text-white/50 uppercase">Explore the Experience</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-[1px] h-12 bg-gradient-to-b from-[#C89B3C] to-transparent"
                />
            </motion.div>
        </section>
    );
}
