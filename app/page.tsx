import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/sections/hero";
import { ROIAnalysis } from "@/components/sections/roi-analysis";
import { ValueProps } from "@/components/sections/value-props";
import { Technology } from "@/components/sections/technology";
import { Solutions } from "@/components/sections/solutions";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
            <Navigation />

            <div id="platform">
                <Hero />
            </div>

            <ROIAnalysis />

            <div id="value">
                <ValueProps />
            </div>

            <div id="technology">
                <Technology />
            </div>

            <div id="solutions">
                <Solutions />
            </div>

            <div id="customers">
                <Testimonials />
            </div>

            <CTA />

            <footer className="py-12 border-t border-border bg-background">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-foreground rounded-full" />
                            <span className="text-lg font-bold tracking-tight">Gika</span>
                        </div>
                        <div className="flex gap-8 text-sm text-muted-foreground">
                            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
                            <a href="#" className="hover:text-foreground transition-colors">Security</a>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            © 2024 Gika Inc.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
