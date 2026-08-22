"use client";
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md py-4 shadow-lg border-b border-white/10' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="font-serif text-2xl tracking-widest text-white uppercase">
                    Lala<span className="text-[#c0c0c0]">.</span>Nails
                </div>
                <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider text-gray-300">
                    <a href="#usluge" className="hover:text-white transition-colors">USLUGE</a>
                    <a href="#galerija" className="hover:text-white transition-colors">GALERIJA</a>
                    <a href="#o-meni" className="hover:text-white transition-colors">O MENI</a>
                </div>
                <a href="#rezervacija" className="border border-white/30 px-6 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-all duration-300">
                    Naruči se
                </a>
            </div>
        </nav>
    );
}