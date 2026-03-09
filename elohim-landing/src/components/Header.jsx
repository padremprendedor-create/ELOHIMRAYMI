import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: '#inicio' },
        { name: 'Problema', href: '#problema' },
        { name: 'Oportunidad', href: '#oportunidad' },
        { name: 'Cómo funciona', href: '#como-funciona' },
        { name: 'Beneficios', href: '#beneficios' },
        { name: 'Para quién es', href: '#para-quien-es' },
        { name: 'Equipo', href: '#equipo' },
        { name: 'FAQ', href: '#faq' },
        { name: 'Contacto', href: '#contacto' },
    ];

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#020617]/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#1e293b] border border-[#22D3EE]/30 flex items-center justify-center overflow-hidden">
                            {/* Placeholder Logo León */}
                            <span className="text-xl">🦁</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#FBBF24] font-bold text-xl leading-none tracking-wide">INVICTUS</span>
                            <span className="text-[#94a3b8] text-xs font-medium">Grupo Inmobiliario</span>
                        </div>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-6">
                        <ul className="flex items-center gap-6">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-sm font-medium text-gray-300 hover:text-[#22D3EE] transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a
                            href="#formulario-registro"
                            className="ml-4 bg-[#FBBF24] hover:bg-[#F59E0B] text-[#020617] text-sm font-bold py-2.5 px-5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] flex items-center gap-2"
                        >
                            QUIERO LA PRESENTACIÓN
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-300 hover:text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <div
                className={`lg:hidden absolute top-full left-0 w-full bg-[#020617]/95 backdrop-blur-xl border-t border-gray-800 transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-screen opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden py-0'
                    }`}
            >
                <ul className="flex flex-col px-4 gap-4">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="block text-base font-medium text-gray-300 hover:text-[#22D3EE] transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <li className="pt-2">
                        <a
                            href="#formulario-registro"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#020617] text-sm font-bold py-3 px-5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] flex items-center justify-center gap-2"
                        >
                            QUIERO LA PRESENTACIÓN <ArrowRight size={16} />
                        </a>
                    </li>
                </ul>
            </div>
        </header>
    );
}
