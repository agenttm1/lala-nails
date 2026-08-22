"use client";
import { useState, useEffect, useRef } from 'react';
import { ArrowRight, X, CheckCircle2, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const uslugePodaci = [
    {
        id: 1,
        naslov: "Trajni Lak",
        cijena: "od 20€",
        kratkiOpis: "Dugotrajna boja i sjaj uz maksimalno očuvanje tvog prirodnog nokta.",
        slika: "/slike/rad1.jpg",
        detalji: [
            "Detaljna dry-manikura i obrada kutikule",
            "Nježno matiranje prirodnog nokta bez oštećenja",
            "Nanošenje vitaminske baze za čvrstoću",
            "Precizno nanošenje boje pod kutikulom",
            "Završni sjaj i njega hranjivim uljem"
        ]
    },
    {
        id: 2,
        naslov: "Geliranje Noktiju",
        cijena: "od 35€",
        kratkiOpis: "Produživanje i ojačavanje za savršen oblik i besprijekornu čvrstoću.",
        slika: "/slike/rad2.jpg",
        detalji: [
            "Priprema nokta i uklanjanje viška kožice",
            "Postavljanje šablona za prirodan izgled produžetka",
            "Izgradnja arhitekture nokta gradivnim gelom",
            "Fino rašpanje za postizanje idealnog oblika",
            "Dizajn po želji i nanošenje završnog sjaja"
        ]
    },
    {
        id: 3,
        naslov: "Skidanje materijala i njega",
        cijena: "od 15€",
        kratkiOpis: "Sigurno uklanjanje gela ili trajnog laka s fokusom na oporavak.",
        slika: "/slike/rad3.jpg",
        detalji: [
            "Strojno i ručno skidanje bez stanjivanja nokta",
            "Poliranje ploče nokta za glatku teksturu",
            "Uređivanje oblika i dužine",
            "Utrljavanje regenerativnog seruma",
            "Masaža ruku hidratantnom kremom"
        ]
    }
];

export default function Usluge() {
    const sekcijaRef = useRef(null);
    const karticeRef = useRef<HTMLDivElement[]>([]);
    const [odabranaUsluga, setOdabranaUsluga] = useState<typeof uslugePodaci[0] | null>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(sekcijaRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sekcijaRef.current, start: "top 75%" } }
        );

        gsap.fromTo(karticeRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out", scrollTrigger: { trigger: sekcijaRef.current, start: "top 60%" } }
        );
    }, []);

    return (
        <section id="usluge" ref={sekcijaRef} className="py-24 bg-[#0a0a0a] relative">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center gap-2 mb-4">
                        <Sparkles className="w-5 h-5 text-[#c0c0c0]" />
                        <span className="text-[#c0c0c0] text-sm tracking-widest uppercase font-medium">Tretmani</span>
                        <Sparkles className="w-5 h-5 text-[#c0c0c0]" />
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Naše Usluge</h2>
                    <p className="text-gray-400 font-light">Kvalitetni materijali i maksimalna posvećenost detaljima.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {uslugePodaci.map((usluga, idx) => (
                        <div 
                            key={usluga.id}
                            ref={el => { if (el) karticeRef.current[idx] = el }}
                            className="bg-[#151515] border border-white/5 p-8 rounded-2xl hover:border-white/20 transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="text-2xl font-serif text-white">{usluga.naslov}</h3>
                                <span className="text-lg font-medium text-[#c0c0c0]">{usluga.cijena}</span>
                            </div>
                            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8 flex-grow">
                                {usluga.kratkiOpis}
                            </p>
                            
                            <button 
                                onClick={() => setOdabranaUsluga(usluga)}
                                className="flex items-center text-sm font-medium text-white group-hover:text-gray-300 transition-colors w-max cursor-pointer"
                            >
                                Saznaj više <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Premium Modal (Popup) - Popravljeno centriranje i skrolanje */}
            {odabranaUsluga && (
                <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
                    <div className="bg-[#111111] border border-white/15 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative overflow-hidden my-auto">
                        
                        {/* Gumb za zatvaranje */}
                        <button 
                            onClick={() => setOdabranaUsluga(null)}
                            className="absolute top-3 right-3 z-50 w-10 h-10 bg-black/80 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors border border-white/20 shadow-lg cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Slika */}
                        <div className="w-full md:w-2/5 h-32 md:h-auto shrink-0 relative">
                            <img 
                                src={odabranaUsluga.slika} 
                                alt={odabranaUsluga.naslov} 
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#111111] to-transparent"></div>
                        </div>

                        {/* Tekstualni dio */}
                        <div className="w-full md:w-3/5 p-6 md:p-8 overflow-y-auto">
                            <div className="inline-block border border-white/20 text-[#c0c0c0] text-[10px] md:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
                                Detalji Tretmana
                            </div>
                            <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">{odabranaUsluga.naslov}</h3>
                            <p className="text-gray-400 text-xs md:text-sm mb-5 font-light">{odabranaUsluga.kratkiOpis}</p>
                            
                            <h4 className="text-white text-sm md:text-base font-medium mb-3">Kako izgleda proces?</h4>
                            <ul className="space-y-2 mb-6">
                                {odabranaUsluga.detalji.map((korak, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#c0c0c0] shrink-0 mr-2.5 mt-0.5" />
                                        <span className="text-gray-300 font-light text-xs md:text-sm">{korak}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                                <span className="text-base md:text-lg font-serif text-white">{odabranaUsluga.cijena}</span>
                                <a 
                                    href="#rezervacija" 
                                    onClick={() => setOdabranaUsluga(null)}
                                    className="bg-white text-black text-xs font-semibold px-5 py-2.5 rounded-full hover:scale-105 transition-transform shadow-md"
                                >
                                    Zatraži Termin
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}