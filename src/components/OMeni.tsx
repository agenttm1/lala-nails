"use client";
import { useEffect, useRef } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function OMeni() {
    const oMeniRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(oMeniRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: oMeniRef.current,
                    start: "top 75%",
                }
            }
        );
    }, []);

    return (
        <section id="o-meni" ref={oMeniRef} className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Tekstualni dio */}
                    <div className="order-2 lg:order-1">
                        <div className="flex items-center gap-3 mb-6">
                            <Heart className="w-5 h-5 text-[#c0c0c0]" />
                            <span className="text-[#c0c0c0] text-sm tracking-widest uppercase font-medium">Home Studio Experience</span>
                        </div>
                        
                        <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
                            Tvoja privatna <br/><span className="italic text-gray-400">nail oaza.</span>
                        </h2>
                        
                        <p className="text-gray-400 font-light text-lg leading-relaxed mb-6">
                            Ono što je počelo iz čiste ljubavi prema estetici i uređenju noktiju, pretvorilo se u posvećenje svakom detalju. U opuštenoj atmosferi mog kućnog studija naglasak je uvijek na vrhunskoj kvaliteti i zdravlju tvojih prirodnih noktiju.
                        </p>
                        
                        <p className="text-gray-400 font-light text-lg leading-relaxed mb-8">
                            Zaboravi na užurbane salone i tvorničku traku. Ovdje imaš svoj mir, potpunu higijenu i dizajn prilagođen točno tvom stilu – bilo da voliš *clean girl* estetiku ili odvažni *nail art*.
                        </p>
                        
                        <div className="flex gap-4">
                            <div className="px-6 py-4 border border-white/10 rounded-xl bg-[#1f1f1f]/30 backdrop-blur-sm">
                                <div className="font-serif text-3xl text-white mb-1">100%</div>
                                <div className="text-xs text-gray-500 uppercase tracking-widest">Posvećenost klijentici</div>
                            </div>
                            <div className="px-6 py-4 border border-white/10 rounded-xl bg-[#1f1f1f]/30 backdrop-blur-sm">
                                <div className="font-serif text-3xl text-white mb-1">VIP</div>
                                <div className="text-xs text-gray-500 uppercase tracking-widest">Pristup i atmosfera</div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Slika s dekorativnim okvirom */}
                    <div className="order-1 lg:order-2 relative group">
                        <div className="absolute inset-0 border-2 border-[#c0c0c0]/40 rounded-2xl transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                        <img 
                            src="/slike/laura.jpg" 
                            alt="Lala Nails Home Studio" 
                            className="relative z-10 rounded-2xl w-full h-[500px] object-cover shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}