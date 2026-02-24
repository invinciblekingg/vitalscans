"use client";

import { useState } from "react";
import { Activity, ChevronRight, CheckCircle2 } from "lucide-react";

export default function HealthAssessment() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState<{ score: number, risk: string, insights: string[] } | null>(null);

    const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
    const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API Call for ML Prediction
        setTimeout(() => {
            setIsSubmitting(false);
            setResult({
                score: 78,
                risk: "Low-Medium",
                insights: [
                    "Good cardiovascular health based on exercise frequency.",
                    "Consider improving sleep consistency to lower stress levels.",
                    "Diet habits indicate a need for more hydration."
                ]
            });
            setStep(4);
        }, 2000);
    };

    return (
        <section id="assessment" className="py-24 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">AI Health Risk <span className="text-primary">Prediction</span></h2>
                    <p className="text-foreground/70 max-w-2xl mx-auto">
                        Take our quick assessment to understand your potential health risks and receive personalized preventive guidance.
                    </p>
                </div>

                <div className="glass dark:glass-dark rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    {/* Progress Bar */}
                    {step < 4 && (
                        <div className="w-full bg-glass-border dark:bg-glass-border-dark h-2 rounded-full mb-8 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500 ease-out"
                                style={{ width: `${(step / 3) * 100}%` }}
                            />
                        </div>
                    )}

                    <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>

                        {/* Step 1: Basic Info */}
                        <div className={`transition-opacity duration-300 ${step === 1 ? "block opacity-100" : "hidden opacity-0"}`}>
                            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                                <span className="bg-primary/20 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                                Basic Information
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Age</label>
                                    <input required type="number" min="1" max="120" className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="e.g., 28" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Gender</label>
                                    <select required className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                                        <option value="">Select gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Height (cm)</label>
                                    <input required type="number" className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="e.g., 175" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Weight (kg)</label>
                                    <input required type="number" className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="e.g., 70" />
                                </div>
                            </div>
                        </div>

                        {/* Step 2: Lifestyle */}
                        <div className={`transition-opacity duration-300 ${step === 2 ? "block opacity-100" : "hidden opacity-0"}`}>
                            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                                <span className="bg-primary/20 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                                Lifestyle Habits
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Exercise Frequency</label>
                                    <select required className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                                        <option value="">Select frequency</option>
                                        <option value="none">Rarely/Never</option>
                                        <option value="light">1-2 times/week</option>
                                        <option value="moderate">3-4 times/week</option>
                                        <option value="heavy">5+ times/week</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Diet Quality</label>
                                    <select required className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                                        <option value="">Select diet type</option>
                                        <option value="poor">Mostly processed/fast food</option>
                                        <option value="average">Mixed</option>
                                        <option value="good">Mostly whole foods/balanced</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Sleep Patterns (Hours/night)</label>
                                    <input required type="number" min="1" max="24" className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="e.g., 7" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Stress Levels</label>
                                    <select required className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                                        <option value="">Select stress level</option>
                                        <option value="low">Low - Generally relaxed</option>
                                        <option value="medium">Medium - Occasional stress</option>
                                        <option value="high">High - Frequently stressed</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Step 3: Medical History */}
                        <div className={`transition-opacity duration-300 ${step === 3 ? "block opacity-100" : "hidden opacity-0"}`}>
                            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                                <span className="bg-primary/20 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                                Medical History
                            </h3>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Smoking Habit</label>
                                    <select required className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                                        <option value="">Select option</option>
                                        <option value="never">Never smoked</option>
                                        <option value="past">Past smoker</option>
                                        <option value="current">Current smoker</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Alcohol Consumption</label>
                                    <select required className="w-full px-4 py-3 rounded-xl bg-background/50 border border-glass-border dark:border-glass-border-dark focus:ring-2 focus:ring-primary outline-none transition-all appearance-none">
                                        <option value="">Select option</option>
                                        <option value="never">Never</option>
                                        <option value="social">Socially/Occasionally</option>
                                        <option value="frequent">Frequently</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Family History of Chronic Illness (Diabetes, Heart Disease, etc.)</label>
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name="history" value="yes" className="w-4 h-4 text-primary bg-background/50 border-glass-border focus:ring-primary" required />
                                            <span>Yes</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name="history" value="no" className="w-4 h-4 text-primary bg-background/50 border-glass-border focus:ring-primary" required />
                                            <span>No</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 4: Results */}
                        {step === 4 && result && (
                            <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-primary to-accent rounded-full flex items-center justify-center mb-6 shadow-xl shadow-primary/30">
                                    <span className="text-4xl font-bold text-white">{result.score}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Health Score</h3>
                                <p className="text-foreground/70 mb-8">Risk Level: <span className="font-semibold text-primary">{result.risk}</span></p>

                                <div className="text-left bg-background/30 rounded-2xl p-6 border border-glass-border dark:border-glass-border-dark">
                                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                                        <Activity size={20} className="text-secondary" />
                                        Early Warning Insights
                                    </h4>
                                    <ul className="space-y-3">
                                        {result.insights.map((insight, idx) => (
                                            <li key={idx} className="flex gap-3 text-sm text-foreground/80">
                                                <CheckCircle2 size={18} className="text-secondary shrink-0 mt-0.5" />
                                                <span>{insight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={() => setStep(1)}
                                    className="mt-8 px-6 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-white transition-all"
                                >
                                    Retake Assessment
                                </button>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        {step < 4 && (
                            <div className="mt-10 flex justify-between items-center">
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    disabled={step === 1}
                                    className={`px-6 py-3 font-medium transition-colors ${step === 1 ? 'opacity-50 cursor-not-allowed text-foreground/50' : 'text-foreground hover:text-primary'}`}
                                >
                                    Back
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-medium transition-all shadow-lg shadow-primary/25 flex items-center gap-2 disabled:opacity-70"
                                >
                                    {isSubmitting ? (
                                        <span className="animate-pulse">Analyzing...</span>
                                    ) : step === 3 ? (
                                        "Get My Result"
                                    ) : (
                                        <>Next Step <ChevronRight size={18} /></>
                                    )}
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
