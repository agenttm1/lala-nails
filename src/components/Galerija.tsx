"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Importamo Lightbox i Zoom plugin
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

export default function Galerija() {
    const headerRef = useRef(null);
    const slikeRef = useRef<HTMLDivElement[]>([]);
    
    // Stanje za kontrolu Lightboxa
    const [isOpen, setIsOpen] = useState(false);
    const [photoIndex, setPhotoIndex] = useState(0);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(headerRef.current,
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 80%",
                }
            }
        );

        gsap.fromTo(slikeRef.current,
            { y: 50, opacity: 0, scale: 0.95 },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 60%",
                }
            }
        );
    }, []);

    const slike = [
        "/slike/rad1.jpg", 
        "/slike/rad2.jpg", 
        "/slike/rad3.jpg"  
    ];

    return (
        <section id="galerija" className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* Popravljeni, centrirani Header za mobitele */}
                <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 md:gap-0 text-center md:text-left">
                    <div className="flex flex-col items-center md:items-start">
                        <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Portfolio</h2>
                        <p className="text-gray-400 font-light">Inspiracija iz našeg studija.</p>
                    </div>
                    <a 
                        href="https://instagram.com/lala._nails_" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[#c0c0c0] hover:text-white transition-colors flex items-center justify-center gap-2 group"
                    >
                        Prati me na Instagramu
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="w-5 h-5 group-hover:scale-110 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {slike.map((slika, idx) => (
                        <div 
                            key={idx} 
                            ref={el => { if (el) slikeRef.current[idx] = el }}
                            // Klikom na sliku postavljamo index i otvaramo Lightbox
                            onClick={() => {
                                setPhotoIndex(idx);
                                setIsOpen(true);
                            }}
                            className="aspect-4/5 rounded-xl relative group overflow-hidden cursor-pointer bg-[#1f1f1f]"
                        >
                            <img 
                                src={slika} 
                                alt={`Nail art rad ${idx + 1}`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-medium tracking-wider text-sm border border-white/50 px-6 py-2 rounded-full backdrop-blur-sm">
                                    Pogledaj
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Komponenta */}
            <Lightbox
                open={isOpen}
                close={() => setIsOpen(false)}
                index={photoIndex}
                slides={slike.map(src => ({ src }))} // Pretvaramo niz stringova u format koji Lightbox traži
                plugins={[Zoom]} // Dodajemo Zoom plugin
                animation={{ swipe: 250 }}
                styles={{ container: { backgroundColor: "rgba(0, 0, 0, 0.9)" } }}
            />
        </section>
    );
}