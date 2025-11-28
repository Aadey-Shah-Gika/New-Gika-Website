"use client";

import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
    return (
        <section className="py-32 bg-background border-t border-border">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            quote: "Gika transformed our support operations. We're handling 3x volume with the same headcount.",
                            author: "CTO, Fintech Unicorn"
                        },
                        {
                            quote: "The accuracy is unmatched. Unlike other AI tools, Gika actually understands our complex data.",
                            author: "VP Data, Fortune 500"
                        },
                        {
                            quote: "Finally, an AI employee that follows our strict compliance protocols without hallucinating.",
                            author: "Head of Risk, Global Bank"
                        }
                    ].map((t, i) => (
                        <Card key={i} className="bg-transparent border-none shadow-none">
                            <CardContent className="p-0">
                                <p className="text-xl md:text-2xl font-medium leading-relaxed mb-6">
                                    "{t.quote}"
                                </p>
                                <p className="text-sm text-muted-foreground font-medium">
                                    — {t.author}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
