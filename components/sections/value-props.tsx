"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Shield, Zap, Network } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: Brain,
        title: "Universal Intelligence",
        description: "One brain that adapts to infinite roles across your enterprise.",
    },
    {
        icon: Network,
        title: "Generative Workflow",
        description: "Orchestrates complex multi-step workflows conversationally.",
    },
    {
        icon: Shield,
        title: "Enterprise Secure",
        description: "SOC 2 Type II compliant with PII redaction and private models.",
    },
    {
        icon: Zap,
        title: "Instant Deployment",
        description: "Pre-integrated with 100+ enterprise apps for immediate value.",
    },
];

export function ValueProps() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardsRef.current!.children, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 bg-secondary/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Why Hire Gika?
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Unlike standard LLMs, Gika is purpose-built for the enterprise.
                        Grounded in your data, secure by design, and ready to work.
                    </p>
                </div>

                <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} className="border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/20 transition-colors duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                                    <feature.icon className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
