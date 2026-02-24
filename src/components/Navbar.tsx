"use client";

import Link from "next/link";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 glass dark:glass-dark transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary p-2 rounded-lg text-white">
                            <Activity size={24} />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-foreground">
                            VitalSense <span className="text-primary">AI</span>
                        </span>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="#features" className="hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium text-foreground">
                                Features
                            </Link>
                            <Link href="#assessment" className="hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium text-foreground">
                                Health Check
                            </Link>
                            <Link href="#wellness" className="hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium text-foreground">
                                Wellness
                            </Link>
                            <Link href="#clinics" className="border border-primary text-primary hover:bg-primary hover:text-white transition-all px-4 py-2 rounded-full text-sm font-medium">
                                Find Care
                            </Link>
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary hover:bg-background focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`${isOpen ? "block" : "hidden"} md:hidden bg-background shadow-lg border-t border-glass-border dark:border-glass-border-dark`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <Link href="#features" className="hover:bg-primary/10 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                        Features
                    </Link>
                    <Link href="#assessment" className="hover:bg-primary/10 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                        Health Check
                    </Link>
                    <Link href="#wellness" className="hover:bg-primary/10 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                        Wellness
                    </Link>
                    <Link href="#clinics" className="hover:bg-primary/10 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                        Find Care
                    </Link>
                </div>
            </div>
        </nav>
    );
}
