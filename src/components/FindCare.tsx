"use client";

import { MapPin, Phone, Hospital, ShieldAlert } from "lucide-react";

export default function FindCare() {
    const clinics = [
        { name: "City Central Hospital", type: "General & Emergency", distance: "2.4 km", status: "Open 24/7" },
        { name: "Green Valley Community Clinic", type: "Preventive Care", distance: "3.8 km", status: "Closes 8 PM" },
        { name: "Mental Wellness Center", type: "Psychiatric Support", distance: "5.1 km", status: "Closes 6 PM" },
    ];

    return (
        <section id="clinics" className="py-24 bg-background relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-3xl filter -z-10 translate-y-[-20%] translate-x-[20%]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Find Care <span className="text-secondary">Near You</span></h2>
                    <p className="text-foreground/70 max-w-2xl mx-auto">
                        Get quick access to healthcare facilities, community clinics, and emergency contacts in your area.
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Map/List View */}
                    <div className="lg:col-span-3 glass dark:glass-dark rounded-3xl p-6 shadow-xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <MapPin className="text-secondary" /> Nearby Clinics
                            </h3>
                            <div className="bg-background/50 rounded-lg p-1 text-sm border border-glass-border">
                                <input type="text" placeholder="Enter ZIP code..." className="bg-transparent border-none outline-none px-3 py-1 w-32 md:w-48" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            {clinics.map((clinic, i) => (
                                <div key={i} className="bg-background/40 hover:bg-background/80 transition-colors border border-glass-border dark:border-glass-border-dark p-4 rounded-2xl flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center">
                                            <Hospital size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">{clinic.name}</h4>
                                            <p className="text-sm text-foreground/60">{clinic.type}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-semibold">{clinic.distance}</div>
                                        <div className="text-xs text-green-500 mt-1">{clinic.status}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-6 py-3 border border-secondary text-secondary rounded-xl font-medium hover:bg-secondary hover:text-white transition-colors">
                            View on Map
                        </button>
                    </div>

                    {/* Emergency & Telemedicine */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl p-8 text-white shadow-xl shadow-red-500/20">
                            <ShieldAlert size={32} className="mb-4" />
                            <h3 className="text-2xl font-bold mb-2">Emergency Hub</h3>
                            <p className="text-white/80 text-sm mb-6">If you are experiencing a medical emergency, please call for help immediately.</p>

                            <div className="space-y-3">
                                <button className="w-full py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                                    <Phone size={20} /> Call Ambulance (108)
                                </button>
                                <button className="w-full py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                                    <Phone size={20} /> Mental Health Crisis Line
                                </button>
                            </div>
                        </div>

                        <div className="glass dark:glass-dark rounded-3xl p-8 shadow-xl border border-glass-border">
                            <h3 className="text-xl font-bold mb-2">Telemedicine</h3>
                            <p className="text-foreground/70 text-sm mb-6">Consult with a verified doctor online right now.</p>
                            <button className="w-full py-4 bg-foreground text-background rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                                Talk to a Doctor
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
