"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Suspense } from "react";

export function Scene({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={className}>
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 15], fov: 35 }}>
                <Suspense fallback={null}>
                    <Environment preset="city" />
                    {children}
                </Suspense>
            </Canvas>
        </div>
    );
}
