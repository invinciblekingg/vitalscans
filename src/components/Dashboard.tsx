"use client";

import { useState } from "react";
import { TrendingUp, Flame, Award, Leaf, Activity, Droplets, Moon } from "lucide-react";

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('overview');

    const stats = [
        { label: "Health Score", value: "82", trend: "+5%", icon: <Activity className="text-secondary" />, color: "bg-secondary/10" },
        { label: "Current Streak", value: "14 Days", trend: "Keep it up!", icon: <Flame className="text-orange-500" />, color: "bg-orange-500/10" },
        { label: "Eco-Health", value: "1,240 pts", trend: "Top 10%", icon: <Leaf className="text-green-500" />, color: "bg-green-500/10" },
    ];

    const habits = [
        { name: "Daily Hydration", progress: 60, target: "2.5L", icon: <Droplets size={18} className="text-blue-500" /> },
        { name: "Sleep Quality", progress: 85, target: "8 hrs", icon: <Moon size={18} className="text-indigo-500" /> },
        { name: "Step Count", progress: 40, target: "10k", icon: <TrendingUp size={18} className="text-primary" /> },
    ];

    const badges = [
        { name: "Early Bird", desc: "Woke up before 6 AM for 5 days.", icon: "🌅" },
        { name: "Hydration Hero", desc: "Met water goals for a week.", icon: "💧" },
        { name: "Zen Master", desc: "Completed 10 meditation sessions.", icon: "🧘" },
    ];

    return (
        <section id="wellness" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Wellness <span className="text-primary">Dashboard</span></h2>
                        <p className="text-foreground/70">Track your progress, build healthy habits, and earn rewards.</p>
                    </div>

                    <div className="flex bg-glass-border dark:bg-glass-border-dark p-1 rounded-xl">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-background shadow-sm text-foreground' : 'text-foreground/60 hover:text-foreground'}`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('achievements')}
                            className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'achievements' ? 'bg-background shadow-sm text-foreground' : 'text-foreground/60 hover:text-foreground'}`}
                        >
                            Achievements
                        </button>
                    </div>
                </div>

                {activeTab === 'overview' ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Top Stats */}
                        <div className="grid md:grid-cols-3 gap-6">
                            {stats.map((stat, i) => (
                                <div key={i} className="glass dark:glass-dark p-6 rounded-2xl flex items-center justify-between hover:-translate-y-1 transition-transform">
                                    <div>
                                        <p className="text-foreground/60 text-sm mb-1">{stat.label}</p>
                                        <h4 className="text-3xl font-bold mb-1">{stat.value}</h4>
                                        <p className="text-xs text-secondary font-medium">{stat.trend}</p>
                                    </div>
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.color}`}>
                                        {stat.icon}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-3 gap-8">
                            {/* Daily Habits */}
                            <div className="lg:col-span-2 glass dark:glass-dark p-6 md:p-8 rounded-3xl">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold">Today's Habits</h3>
                                    <button className="text-sm text-primary hover:underline">View All</button>
                                </div>
                                <div className="space-y-6">
                                    {habits.map((habit, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-center mb-2">
                                                <div className="flex items-center gap-2">
                                                    {habit.icon}
                                                    <span className="font-medium text-sm">{habit.name}</span>
                                                </div>
                                                <span className="text-xs text-foreground/60">{habit.progress}% of {habit.target}</span>
                                            </div>
                                            <div className="w-full bg-glass-border dark:bg-glass-border-dark h-3 rounded-full overflow-hidden">
                                                <div
                                                    className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-1000 ease-out"
                                                    style={{ width: `${habit.progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mood Tracker Mini */}
                            <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-3xl text-white flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xl font-bold mb-2">How are you feeling?</h3>
                                    <p className="text-white/80 text-sm mb-6">Log your mood to see trends over time.</p>
                                    <div className="flex justify-between">
                                        {["😢", "😐", "🙂", "😊", "🤩"].map((emoji, i) => (
                                            <button key={i} className="text-3xl hover:scale-125 transition-transform origin-bottom hover:-translate-y-2">
                                                {emoji}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-8 pt-6 border-t border-white/20">
                                    <p className="text-xs font-medium text-white/90 italic">
                                        "Health is not just about what you're eating. It's also about what you're thinking and saying."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 glass dark:glass-dark p-8 rounded-3xl">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                            <Award className="text-yellow-500" /> Earned Badges
                        </h3>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {badges.map((badge, i) => (
                                <div key={i} className="bg-background/50 border border-glass-border dark:border-glass-border-dark p-6 rounded-2xl flex flex-col items-center text-center hover:bg-background/80 transition-colors cursor-pointer">
                                    <span className="text-5xl mb-4 filter drop-shadow-md">{badge.icon}</span>
                                    <h4 className="font-bold mb-2">{badge.name}</h4>
                                    <p className="text-sm text-foreground/70">{badge.desc}</p>
                                </div>
                            ))}

                            {/* Locked Badge */}
                            <div className="bg-background/30 border border-dashed border-glass-border dark:border-glass-border-dark p-6 rounded-2xl flex flex-col items-center text-center opacity-50 grayscale">
                                <span className="text-5xl mb-4">🏃‍♂️</span>
                                <h4 className="font-bold mb-2">Marathoner</h4>
                                <p className="text-sm text-foreground/70">Walk 100km in a month.</p>
                            </div>
                            <div className="bg-background/30 border border-dashed border-glass-border dark:border-glass-border-dark p-6 rounded-2xl flex flex-col items-center text-center opacity-50 grayscale">
                                <span className="text-5xl mb-4">🥗</span>
                                <h4 className="font-bold mb-2">Clean Eater</h4>
                                <p className="text-sm text-foreground/70">Log perfect diet for 7 days.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
