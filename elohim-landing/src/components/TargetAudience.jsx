import { Target, Users, MapPin, Search } from 'lucide-react';

export default function TargetAudience() {
    const items = [
        {
            icon: <MapPin />,
            text: "Profesionales, empresarios o emprendedores de Cusco y otras regiones del Perú que desean invertir en hotelería de lujo sin tener que construir ni administrar un hotel."
        },
        {
            icon: <Globe />,
            text: "Inversionistas extranjeros que buscan exposición a proyectos turísticos en destinos consolidados como el Valle Sagrado."
        },
        {
            icon: <TrendingUp />,
            text: "Ahorristas que quieren pasar de tener su dinero quieto a participar en un proyecto con potencial de rentabilidad y respaldo en activo real."
        },
        {
            icon: <Heart />,
            text: "Personas que valoran tanto la rentabilidad como el impacto en su región y comunidad."
        }
    ];

    return (
        <section id="para-quien-es" className="py-24 lg:py-32 bg-white relative overflow-hidden">
            {/* Decorative large text */}
            <h2 className="absolute -left-10 top-10 text-[180px] font-black text-[#F8FAFC] select-none pointer-events-none uppercase -z-0">
                Inversores
            </h2>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] uppercase tracking-tight mb-6">
                        ¿Es <span className="text-[#FBBF24]">Elohim Raymi</span> para ti?
                    </h2>
                    <p className="text-xl text-[#64748B] font-light leading-relaxed">
                        Este proyecto ha sido pensado para inversionistas que comparten tres cosas:
                        <strong className="text-[#0F172A] font-semibold"> visión de largo plazo, amor por el Valle Sagrado y deseo de hacer que su dinero trabaje mejor.</strong>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {items.map((item, idx) => (
                        <div key={idx} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-3xl p-8 hover:border-[#22D3EE] transition-colors flex gap-6 items-start group">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm text-[#0F172A] group-hover:bg-[#22D3EE] group-hover:text-white transition-colors border border-gray-100">
                                {item.icon}
                            </div>
                            <p className="text-[#334155] font-medium leading-relaxed pt-1">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-lg text-[#0F172A] font-bold mb-6">✅ Si te ves en esta lista, completa el formulario y accede a la presentación para inversionistas.</p>
                    <a href="#formulario-registro" className="inline-flex items-center justify-center bg-[#FBBF24] hover:bg-[#F59E0B] text-[#022C22] font-extrabold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-[0_4px_15px_rgba(251,191,36,0.3)] border border-transparent">
                        QUIERO LA PRESENTACIÓN
                    </a>
                </div>
            </div>
        </section>
    );
}

// Inline fallback icons
function Globe() {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
}
function TrendingUp() {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>
}
function Heart() {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
}
