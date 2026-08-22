export default function Footer() {
    return (
        <footer className="border-t border-white/10 py-12 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="font-serif text-xl tracking-widest text-white uppercase">
                    Lala<span className="text-[#c0c0c0]">.</span>Nails
                </div>
                <div className="text-gray-500 font-light text-sm text-center">
                    © 2026 Lala Nails. Sva prava pridržana.
                </div>
                <div className="text-gray-600 font-medium text-xs tracking-widest uppercase flex items-center gap-2">
                    <span>Developed by</span>
                    <a href="https://www.instagram.com/tmstudios31/" className="text-gray-400 hover:text-white transition-colors">TM Studio</a>
                </div>
            </div>
        </footer>
    );
}