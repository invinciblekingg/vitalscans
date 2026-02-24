"use client";

import { Lightbulb, Apple, Moon, BicepsFlexed } from "lucide-react";

export default function Recommendations() {
    const cards = [
        {
            title: "Nutrition & Diet",
            icon: <Apple className="text-green-500" size={28} />,
            color: "bg-green-500/10 border-green-500/20",
            tips: ["Increase daily water intake to 2.5L", "Add more leafy greens to lunch", "Reduce processed sugar"]
        },
        {
            title: "Sleep Hygiene",
            icon: <Moon className="text-indigo-500" size={28} />,
            color: "bg-indigo-500/10 border-indigo-500/20",
            tips: ["Maintain a 10 PM bedtime", "No screens 1 hour before sleep", "Keep bedroom temperature cool"]
        },
        {
            title: "Physical Activity",
            icon: <BicepsFlexed className="text-orange-500" size={28} />,
            color: "bg-orange-500/10 border-orange-500/20",
            tips: ["Aim for 10,000 steps daily", "30 mins of moderate cardio", "Stretch after waking up"]
        }
    ];

    return (
        <section id="features" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                        <Lightbulb size={16} /> AI-Powered Advice
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Personalized <span className="text-gradient">Preventive Plans</span></h2>
                    <p className="text-foreground/70 max-w-2xl">Based on your recent health assessment and wellness tracking, here are your top action items to improve longevity.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, i) => (
                        <div key={i} className={`glass dark:glass-dark rounded-3xl p-8 border ${card.color} hover:-translate-y-2 transition-all duration-300 relative group`}>
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-background mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{card.title}</h3>
                            <ul className="space-y-3">
                                {card.tips.map((tip, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                                        <span className="w-1.5 h-1.5 rounded-full bg-foreground/30 mt-1.5 shrink-0" />
                                        <span>{tip}</span>
                                    </li>
                                ))}
                            </ul>
                            <button className="mt-8 text-sm font-semibold text-foreground hover:underline flex items-center gap-1">
                                View detailed plan →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
