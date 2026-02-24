"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, HeartPulse, Activity } from "lucide-react";

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Background gradient animation
            gsap.to(".bg-gradient-mesh", {
                backgroundPosition: "100% 100%",
                duration: 20,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // Staggered reveal
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.fromTo(
                titleRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, delay: 0.2 }
            )
                .fromTo(
                    textRef.current,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8 },
                    "-=0.6"
                )
                .fromTo(
                    buttonsRef.current?.children as unknown as Element[],
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
                    "-=0.4"
                )
                .fromTo(
                    cardsRef.current?.children as unknown as Element[],
                    { scale: 0.9, opacity: 0, y: 30 },
                    { scale: 1, opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.2)" },
                    "-=0.2"
                );

            // Heartbeat continuous animation
            gsap.to(".heartbeat-icon", {
                scale: 1.15,
                duration: 0.8,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
            {/* Animated Mesh Background Mesh */}
            <div className="bg-gradient-mesh absolute inset-0 opacity-10 dark:opacity-20" style={{
                backgroundImage: "radial-gradient(circle at center, var(--color-primary), transparent 30%), radial-gradient(circle at bottom right, var(--color-secondary), transparent 40%)",
                backgroundSize: "200% 200%"
            }} />

            {/* Decorative Blur */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl filter -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-accent/20 rounded-full blur-3xl filter -z-10 animate-pulse" style={{ animationDelay: '1s' }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/20 text-primary mb-6 text-sm font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        AI-Powered Health Companion
                    </div>

                    <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                        Predict <span className="text-gradient">Tomorrow's</span> Health Today
                    </h1>

                    <p ref={textRef} className="text-xl text-foreground/80 mb-8 leading-relaxed max-w-xl">
                        Empower your life with AI-driven preventive health insights, mental wellness support, and personalized lifestyle recommendations.
                    </p>

                    <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
                        <button className="group px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-medium transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
                            Check My Risk Score
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 glass dark:glass-dark hover:bg-foreground/5 rounded-full font-medium transition-all flex items-center justify-center">
                            Explore Features
                        </button>
                    </div>
                </div>

                <div ref={cardsRef} className="hidden lg:grid grid-cols-2 gap-6 relative">
                    <div className="glass dark:glass-dark p-6 rounded-3xl transform translate-y-12 shadow-xl hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                            <HeartPulse size={24} className="heartbeat-icon" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2 text-foreground">Health Risk AI</h3>
                        <p className="text-foreground/70 text-sm">Predictive analytics for lifestyle diseases based on your habits.</p>
                    </div>

                    <div className="glass dark:glass-dark p-6 rounded-3xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-12 h-12 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-4">
                            <Activity size={24} />
                        </div>
                        <h3 className="font-semibold text-lg mb-2 text-foreground">Wellness Tracker</h3>
                        <p className="text-foreground/70 text-sm">Monitor daily habits, sleep, and physical activity seamlessly.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
