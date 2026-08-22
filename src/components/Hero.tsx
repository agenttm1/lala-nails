"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
    const heroRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(heroRef.current, 
            { y: 30, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1.5, ease: "power3.out", delay: 0.2 }
        );
    }, []);

    // Lokalne putanje do tvojih videa
    const videi = [
        "/videi/vid1.mp4",
        "/videi/vid2.mp4",
        "/videi/vid3.mp4",
        "/videi/vid4.mp4",
        "/videi/vid5.mp4"
    ];

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
            
            {/* Asimetrični Video Grid Pozadina */}
            <div className="absolute inset-0 z-0 opacity-40">
                {/* Scale-110 i rotacija daju taj dinamičan, malo nakošen "edgy" izgled */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-[110vw] h-[110vh] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-2">
                    
                    {/* Veliki vertikalni video */}
                    <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden">
                        <video src={videi[0]} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Široki video */}
                    <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden">
                        <video src={videi[1]} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Kockasti video */}
                    <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden">
                        <video src={videi[2]} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Još jedan vertikalni */}
                    <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden hidden md:block">
                        <video src={videi[3]} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Završni široki */}
                    <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden">
                        <video src={videi[4]} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                    </div>
                </div>

                {/* Dvostruki Gradient - jedan s vrha za navbar, jedan s dna za mekani prijelaz u iduću sekciju */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"></div>
            </div>

            {/* Sadržaj (Tekst) */}
            <div ref={heroRef} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <p className="text-[#c0c0c0] tracking-[0.3em] text-sm md:text-base uppercase mb-6 font-medium bg-black/30 inline-block px-6 py-2 rounded-full backdrop-blur-sm border border-white/10">
                    Home Nail Studio
                </p>
                <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight drop-shadow-2xl">
                    Njega i umjetnost <br/><span className="italic text-gray-300">na tvojim noktima.</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl mb-10 font-light max-w-2xl mx-auto drop-shadow-md bg-black/20 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
                    Ekskluzivan VIP tretman u opuštenoj atmosferi. Tvoje ruke zaslužuju savršenstvo.
                </p>
                <a href="#rezervacija" className="inline-block bg-white text-black font-semibold px-10 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                    Rezerviraj Svoj Termin
                </a>
            </div>
        </section>
    );
}