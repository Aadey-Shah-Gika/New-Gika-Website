"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area } from "recharts";

gsap.registerPlugin(ScrollTrigger);

const data = [
    { name: "Q1", value: 4000 },
    { name: "Q2", value: 3000 },
    { name: "Q3", value: 2000 },
    { name: "Q4", value: 2780 },
    { name: "Q5", value: 1890 },
    { name: "Q6", value: 2390 },
];

const areaData = [
    { name: "Jan", uv: 4000, pv: 2400 },
    { name: "Feb", uv: 3000, pv: 1398 },
    { name: "Mar", uv: 2000, pv: 9800 },
    { name: "Apr", uv: 2780, pv: 3908 },
    { name: "May", uv: 1890, pv: 4800 },
    { name: "Jun", uv: 2390, pv: 3800 },
];

function Counter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        gsap.fromTo(el,
            { innerText: 0 },
            {
                innerText: end,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
                snap: { innerText: 1 },
                onUpdate: function () {
                    el.innerText = prefix + Math.ceil(Number(this.targets()[0].innerText)).toLocaleString() + suffix;
                }
            }
        );
    }, [end, suffix, prefix]);

    return <span ref={ref} className="tabular-nums">0</span>;
}

export function ROIAnalysis() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="py-32 bg-background border-t border-border">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                            Multiply your workforce <br />
                            <span className="text-muted-foreground">in minutes.</span>
                        </h2>
                        <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                            Gika's Generative Workflow Engine™ activates new AI employees to execute complex workflows.
                            Pre-integrated with your enterprise stack, delivering immediate ROI.
                        </p>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <div className="text-4xl font-bold mb-2">
                                    <Counter end={20} suffix="x" />
                                </div>
                                <p className="text-sm text-muted-foreground uppercase tracking-wider">ROI Multiple</p>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">
                                    <Counter end={90} suffix="%" />
                                </div>
                                <p className="text-sm text-muted-foreground uppercase tracking-wider">Cost Reduction</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <Card className="border-border/50 shadow-none bg-secondary/20">
                            <CardHeader>
                                <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Efficiency Gains</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[250px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={areaData}>
                                            <defs>
                                                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="hsl(var(--foreground))" stopOpacity={0.1} />
                                                    <stop offset="95%" stopColor="hsl(var(--foreground))" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <Area
                                                type="monotone"
                                                dataKey="uv"
                                                stroke="hsl(var(--foreground))"
                                                strokeWidth={2}
                                                fillOpacity={1}
                                                fill="url(#colorUv)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-border/50 shadow-none bg-secondary/20">
                            <CardHeader>
                                <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Task Automation</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[250px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={data}>
                                            <Bar
                                                dataKey="value"
                                                fill="hsl(var(--foreground))"
                                                radius={[4, 4, 0, 0]}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
