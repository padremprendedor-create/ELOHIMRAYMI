import { Bell, Clock, Plane, CalendarClock } from 'lucide-react';

export default function WhyNow() {
    return (
        <section className="py-24 lg:py-32 bg-[#020617] relative overflow-hidden" id="por-que-ahora">

            {/* Decors */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1526392060635-9d60198d3de3?q=80&w=2674&auto=format&fit=crop')] opacity-[0.03] bg-cover mix-blend-screen pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
                        ¿Por qué esta oportunidad es tan relevante en este momento?
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Main Text & Factors */}
                    <div className="col-span-1 lg:col-span-7 space-y-8">
                        <p className="text-xl text-[#F9FAFB] font-light">
                            En inversión, el <strong className="text-[#FBBF24] font-semibold">momento</strong> es tan importante como el <strong className="text-[#FBBF24] font-semibold">proyecto</strong>. Hoy se alinean tres factores clave:
                        </p>

                        <div className="space-y-6">
                            {[
                                {
                                    title: "Crecimiento del turismo",
                                    desc: "en Cusco y el Valle Sagrado.",
                                    icon: <Globe /> // Fallback, lucide imports below
                                },
                                {
                                    title: "Nuevo aeropuerto internacional de Chinchero",
                                    desc: "que aumentará el flujo de visitantes en los próximos años.",
                                    icon: <Plane />
                                },
                                {
                                    title: "Etapa temprana del proyecto",
                                    desc: "donde los primeros socios acceden a condiciones preferentes.",
                                    icon: <CalendarClock />
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4 bg-[#0f172a] border border-[#1e293b] p-6 rounded-2xl hover:border-[#22D3EE]/50 transition-colors">
                                    <div className="w-12 h-12 bg-[#22D3EE]/10 rounded-full flex items-center justify-center shrink-0 border border-[#22D3EE]/30">
                                        <span className="text-[#22D3EE] font-bold text-xl">{idx + 1}</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                                        {item.desc && <p className="text-[#94a3b8]">{item.desc}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#1e293b]/40 border-l-4 border-[#22C55E] p-6 rounded-r-2xl">
                            <p className="text-white font-medium mb-3">Eso significa que quienes entren ahora pueden:</p>
                            <ul className="space-y-2 text-[#CBD5E1]">
                                <li className="flex gap-2 items-center">• Tener <strong className="text-white">mejor valor por acción</strong>.</li>
                                <li className="flex gap-2 items-center">• Tener <strong className="text-white">prioridad</strong> frente a futuras rondas.</li>
                                <li className="flex gap-2 items-center">• Participar desde el inicio en la historia del resort.</li>
                            </ul>
                        </div>

                        <a href="#formulario-registro" className="inline-block mt-4 border-2 border-[#22D3EE] text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#020617] font-bold py-3 px-8 rounded-full transition-all">
                            QUIERO CONOCER EL PROYECTO POR DENTRO
                        </a>

                    </div>

                    {/* Highlight Card */}
                    <div className="col-span-1 lg:col-span-5 relative mt-4 lg:mt-0">
                        <div className="sticky top-24 bg-gradient-to-b from-[#1e293b] to-[#0f172a] border border-[#FBBF24]/30 p-8 lg:p-10 rounded-3xl shadow-[0_0_40px_rgba(251,191,36,0.15)] glow-effect">
                            <div className="w-16 h-16 bg-[#FBBF24]/20 rounded-2xl flex items-center justify-center mb-6 border border-[#FBBF24]/50">
                                <Bell className="text-[#FBBF24]" size={32} />
                            </div>

                            <h3 className="text-3xl font-extrabold text-white mb-6 uppercase">
                                🔔 Próximo hito:
                            </h3>

                            <p className="text-xl text-[#F9FAFB] font-light leading-relaxed mb-6">
                                El <strong className="text-[#22D3EE] font-bold text-2xl">28 de marzo</strong> realizaremos el lanzamiento oficial en Cusco.
                            </p>

                            <p className="text-[#94a3b8] font-medium leading-relaxed">
                                Los inversionistas registrados en esta página tendrán <strong className="text-white">prioridad</strong> para participar en esa presentación y acceder a los cupos de la etapa actual.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

// Inline fallback since Globe was used incorrectly above in map
function Globe() {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
}
