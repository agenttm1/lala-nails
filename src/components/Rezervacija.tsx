"use client";
import { useEffect, useRef } from 'react';
import Cal, { getCalApi } from "@calcom/embed-react";
import { MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Info } from 'lucide-react';

export default function Rezervacija() {
    const rezRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.fromTo(rezRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: rezRef.current,
                    start: "top 75%",
                }
            }
        );

        // Učitavanje Cal.com API-ja i postavljanje dark teme
        (async function () {
            const cal = await getCalApi({});
            cal("ui", {
                theme: "dark",
                styles: { branding: { brandColor: "#ffffff" } },
                hideEventTypeDetails: false,
                layout: "month_view"
            });
        })();
    }, []);

    return (
        <section id="rezervacija" ref={rezRef} className="py-24 bg-[#050505] relative overflow-hidden">
            {/* Pozadinski sjaj */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#c0c0c0]/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/5 text-[#c0c0c0] mb-4">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">Zatraži Termin</h2>

                    
                    <p className="text-gray-400 font-light text-sm">Odaberi slobodan termin u kalendaru. Potvrda stiže na mail!</p>
                </div>

                {/* NOVO: Info okvir za fleksibilno radno vrijeme */}
                <div className="max-w-2xl mx-auto mb-10 bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4 items-start backdrop-blur-sm">
                    <Clock className="w-6 h-6 text-[#c0c0c0] shrink-0 mt-0.5" />
                    <div>
                        <h4 className="text-white text-sm font-medium tracking-wide mb-1">Fleksibilno radno vrijeme</h4>
                        <p className="text-gray-400 text-sm font-light leading-relaxed">
                            Zbog školskih i privatnih obaveza, te želje da svakoj klijentici posvetim maksimalnu pažnju, radno vrijeme se prilagođava na tjednoj bazi. Svi dostupni termini za tekući mjesec su ažurirani i vidljivi u kalendaru ispod.
                        </p>
                    </div>
                </div>

                {/* Cal.com Kalendar */}
                <div className="bg-[#1f1f1f]/40 backdrop-blur-xl p-2 md:p-6 rounded-3xl border border-white/10 shadow-2xl min-h-[600px] overflow-hidden">
                    <Cal
                        calLink="tm-studio-gpdiry/lala-nails-rezervacija-termina" 
                        style={{ width: "100%", height: "100%", overflow: "scroll" }}
                        config={{ layout: "month_view" }}
                    />
                </div>
            </div>
        </section>
    );
}