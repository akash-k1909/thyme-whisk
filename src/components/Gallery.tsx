"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

const galleryImages = [
    "https://picsum.photos/seed/d1/800/1200",
    "https://picsum.photos/seed/d2/800/1200",
    "https://picsum.photos/seed/d3/800/1200",
    "https://picsum.photos/seed/d4/800/1200",
    "https://picsum.photos/seed/d5/800/1200",
    "https://picsum.photos/seed/d6/800/1200",
];

function CarouselItem({ url, index, total, radius }: { url: string, index: number, total: number, radius: number }) {
    const [hovered, setHovered] = useState(false);
    const imageRef = useRef<THREE.Mesh>(null);
    const angle = (index / total) * Math.PI * 2;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;

    useFrame((state, delta) => {
        if (imageRef.current) {
            // Scale up on hover
            const targetScale = hovered ? 1.2 : 1;
            imageRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), delta * 5);

            // Make hovered items glow slightly by modifying the material's color or simply adjusting position to pop out
            const targetY = hovered ? 0.5 : 0;
            const targetZ = hovered ? z * 1.1 : z;
            const targetX = hovered ? x * 1.1 : x;

            imageRef.current.position.y = THREE.MathUtils.lerp(imageRef.current.position.y, targetY, delta * 5);
            imageRef.current.position.x = THREE.MathUtils.lerp(imageRef.current.position.x, targetX, delta * 5);
            imageRef.current.position.z = THREE.MathUtils.lerp(imageRef.current.position.z, targetZ, delta * 5);
        }
    });

    return (
        <group position={[x, 0, z]} rotation={[0, angle, 0]}>
            {/* Background glow plate visible on hover */}
            <mesh position={[0, 0, -0.05]} scale={hovered ? 1.25 : 1}>
                <planeGeometry args={[2.1, 3.1]} />
                <meshBasicMaterial color="#C89B3C" transparent opacity={hovered ? 0.3 : 0} depthWrite={false} />
            </mesh>

            <Image
                ref={imageRef as any}
                url={url}
                alt={`Gallery image ${index}`}
                transparent
                // @ts-ignore
                scale={[2, 3, 1]}
                onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
                onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
            />
        </group>
    );
}

function CarouselScene({ scrollVelocity }: { scrollVelocity: React.MutableRefObject<number> }) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (groupRef.current) {
            // Base auto rotation + velocity from user scroll
            const autoRotateSpeed = 0.05 * delta;

            // Apply momentum based velocity and gradually decay it
            scrollVelocity.current *= 0.95; // friction

            groupRef.current.rotation.y += autoRotateSpeed + scrollVelocity.current * delta;
        }
    });

    const radius = 4;

    return (
        <group ref={groupRef} position={[0, 0, -2]}>
            {galleryImages.map((src, index) => (
                <CarouselItem
                    key={src}
                    url={src}
                    index={index}
                    total={galleryImages.length}
                    radius={radius}
                />
            ))}
        </group>
    );
}

export default function Gallery() {
    const scrollVelocity = useRef(0);

    // Catch wheel events on the parent wrapper to spin the carousel
    const handleWheel = (e: React.WheelEvent) => {
        // Determine scroll direction and add velocity
        scrollVelocity.current += e.deltaY * 0.002;
    };

    // Optional: drag to rotate
    const handlePointerMove = (e: React.PointerEvent) => {
        if (e.buttons === 1) { // Left click held down
            scrollVelocity.current += e.movementX * 0.005;
        }
    };

    return (
        <section
            id="gallery"
            className="relative w-full h-[120vh] bg-[#0B0B0B] border-t border-white/5 overflow-hidden flex flex-col items-center"
            onWheel={handleWheel}
            onPointerMove={handlePointerMove}
        >
            <div className="container mx-auto px-6 max-w-7xl pt-24 relative z-20 pointer-events-none">
                <div className="text-center mb-8">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#C89B3C] font-medium tracking-[0.2em] uppercase text-[10px] md:text-sm mb-4 block"
                    >
                        A Visual Feast
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-white mb-6"
                    >
                        The Gallery Experience
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1 bg-[#C89B3C] mx-auto"
                    />
                </div>
                <p className="text-white/50 text-center max-w-lg mx-auto font-body text-sm tracking-widest uppercase">
                    Scroll or drag to rotate
                </p>
            </div>

            {/* 3D Carousel Canvas */}
            <div className="absolute inset-x-0 bottom-0 h-full mt-32 z-10 cursor-grab active:cursor-grabbing">
                <Canvas camera={{ position: [0, 1, 8], fov: 45 }}>
                    <ambientLight intensity={0.8} />

                    <CarouselScene scrollVelocity={scrollVelocity} />

                    <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.5} far={10} color="#000000" position={[0, -2, 0]} />
                    <Environment preset="city" />
                </Canvas>
            </div>

            {/* Vignette gradients */}
            <div className="absolute top-0 w-full h-40 bg-gradient-to-b from-[#0B0B0B] to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[#0B0B0B] to-transparent z-20 pointer-events-none" />
        </section>
    );
}
