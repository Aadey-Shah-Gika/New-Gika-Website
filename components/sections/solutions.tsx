"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const personas = [
    {
        role: "Customer Support",
        action: "Resolve tickets 24/7",
        description: "Autonomously handles L1/L2 queries, processes refunds, and updates CRM records.",
    },
    {
        role: "Sales Analyst",
        action: "Qualify leads instantly",
        description: "Enriches prospect data, scores leads, and drafts personalized outreach sequences.",
    },
    {
        role: "Risk Manager",
        action: "Monitor compliance",
        description: "Real-time audit of communications and transactions against regulatory frameworks.",
    },
    {
        role: "Data Scientist",
        action: "Generate insights",
        description: "Conversational interface to query complex databases and generate visualization reports.",
    },
];

export function Solutions() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".solution-card");

            gsap.to(cards, {
                xPercent: -100 * (cards.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (cards.length - 1),
                    end: () => "+=" + (containerRef.current?.offsetWidth || 0),
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 bg-secondary/30 overflow-hidden">
            <div className="container mx-auto px-4 mb-12">
                <h2 className="text-4xl font-bold mb-4">One Employee. Infinite Roles.</h2>
                <p className="text-xl text-muted-foreground">Deploy Gika across any department.</p>
            </div>

            <div ref={scrollRef} className="flex gap-8 px-4 w-[400%]">
                {personas.map((persona, index) => (
                    <div key={index} className="solution-card w-full max-w-2xl">
                        <Card className="h-full bg-background border-border hover:border-foreground/50 transition-colors duration-500 group cursor-pointer">
                            <CardHeader>
                                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                    {persona.role}
                                </div>
                                <CardTitle className="text-3xl md:text-4xl font-bold group-hover:translate-x-2 transition-transform duration-300">
                                    {persona.action}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-lg text-muted-foreground mb-8">
                                    {persona.description}
                                </p>
                                <div className="flex items-center gap-2 font-medium text-sm group-hover:gap-4 transition-all">
                                    Explore Persona <ArrowRight className="w-4 h-4" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
        </section>
    );
}
