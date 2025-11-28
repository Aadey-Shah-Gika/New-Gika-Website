"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { Scene } from "@/components/canvas/scene";
import { FloatingNodes } from "@/components/canvas/floating-nodes";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRight, ArrowDown } from "lucide-react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(titleRef.current, {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power4.out",
                delay: 0.5,
            })
                .from(subtitleRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                }, "-=0.5")
                .from(ctaRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                }, "-=0.5");
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background">
            <div className="absolute inset-0 z-0 opacity-40">
                <Scene>
                    <FloatingNodes count={150} />
                </Scene>
            </div>

            <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
                <div className="max-w-4xl mx-auto">
                    <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-border bg-background/50 backdrop-blur-sm text-sm font-medium text-muted-foreground animate-fade-in">
                        Universal Entity Intelligence
                    </div>

                    <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-8 text-balance">
                        One Intelligence, <br />
                        <span className="text-muted-foreground">Infinite Decisions.</span>
                    </h1>

                    <p ref={subtitleRef} className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed text-balance">
                        Meet Gika, your Universal AI Employee. Powered by the Generative Entity Engine™ to automate complex decisions across every role.
                    </p>

                    <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <MagneticButton size="lg" className="h-14 px-8 text-lg rounded-full group">
                            Hire Gika Today
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </MagneticButton>
                        <MagneticButton variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full">
                            View Capabilities
                        </MagneticButton>
                    </div>
                </div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
                        <span className="text-xs uppercase tracking-widest">Scroll</span>
                        <ArrowDown className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </section>
    );
}
