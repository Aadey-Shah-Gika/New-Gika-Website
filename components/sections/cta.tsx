"use client";

import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRight } from "lucide-react";

export function CTA() {
    return (
        <section className="py-32 bg-foreground text-background relative overflow-hidden">
            <div className="container mx-auto px-4 text-center relative z-10">
                <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                    Ready to hire Gika?
                </h2>
                <p className="text-xl md:text-2xl text-background/60 mb-12 max-w-2xl mx-auto">
                    Join the enterprises transforming their workforce with Universal Entity Intelligence.
                </p>

                <div className="flex justify-center">
                    <MagneticButton
                        size="lg"
                        className="h-16 px-10 text-lg rounded-full bg-background text-foreground hover:bg-background/90"
                    >
                        Start Free Pilot
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </MagneticButton>
                </div>
            </div>
        </section>
    );
}
