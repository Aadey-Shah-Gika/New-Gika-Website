"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, X } from "lucide-react";
import { Scene } from "@/components/canvas/scene";
import { FloatingNodes } from "@/components/canvas/floating-nodes";

gsap.registerPlugin(ScrollTrigger);

export function Technology() {
    const containerRef = useRef<HTMLDivElement>(null);
    const tableRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(tableRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 60%",
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 bg-background relative overflow-hidden">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none">
                <Scene>
                    <FloatingNodes count={50} />
                </Scene>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mb-20">
                    <h2 className="text-4xl font-bold mb-6">
                        Generative Entity Engine™
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Why standard LLMs fail at enterprise scale, and how Gika succeeds.
                    </p>
                </div>

                <div ref={tableRef} className="border border-border rounded-lg overflow-hidden bg-background/80 backdrop-blur-sm">
                    <div className="grid grid-cols-3 p-6 border-b border-border bg-secondary/30 font-medium">
                        <div>Capability</div>
                        <div className="text-muted-foreground">Standard LLMs</div>
                        <div className="font-bold">Gika Entity Engine</div>
                    </div>

                    {[
                        { name: "Context Window", llm: "Limited", gika: "Infinite (Graph-based)" },
                        { name: "Hallucinations", llm: "High Risk", gika: "Zero (Grounded)" },
                        { name: "Data Privacy", llm: "Public Training", gika: "Private Models" },
                        { name: "Actionability", llm: "Chat Only", gika: "Full Execution" },
                        { name: "Cost", llm: "High Token Costs", gika: "90% Lower" },
                    ].map((row, i) => (
                        <div key={i} className="grid grid-cols-3 p-6 border-b border-border last:border-0 hover:bg-secondary/10 transition-colors">
                            <div className="font-medium">{row.name}</div>
                            <div className="text-muted-foreground flex items-center gap-2">
                                <X className="w-4 h-4 text-destructive" />
                                {row.llm}
                            </div>
                            <div className="font-bold flex items-center gap-2">
                                <Check className="w-4 h-4 text-foreground" />
                                {row.gika}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
