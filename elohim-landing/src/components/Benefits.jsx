import { TrendingUp, Heart, CheckCircle2 } from 'lucide-react';

export default function Benefits() {
    const financial = [
        "Participación en un proyecto hotelero de alto potencial en el Valle Sagrado.",
        "Proyecciones de rentabilidad anual entre 8% y 15%.",
        "Plusvalía del activo inmobiliario en una zona turística en crecimiento.",
        "Ticket accesible desde US$2,000 para democratizar el acceso a la hotelería de lujo."
    ];

    const lifestyle = [
        "Orgullo de ser copropietario de un resort en el Valle Sagrado.",
        "Beneficios exclusivos para socios: noches de estadía, tarifas especiales, prioridad en reservas, etc.",
        "Contribuir a que la riqueza del turismo se quede en casa y beneficie a comunidades locales.",
        "Ser parte de un proyecto visionario que puede trascender generaciones."
    ];

    return (
        <section id="beneficios" className="py-24 lg:py-32 bg-[#0B1120] relative">
            <div className="absolute inset-0 bg-gradient-to-b from-[#020617] to-transparent opacity-80 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9FAFB] uppercase tracking-tight">
                        ¿Qué ganas al ser <span className="text-[#FBBF24]">socio de Elohim Raymi</span>?
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* Financial Benefits */}
                    <div className="bg-[#1e293b]/50 backdrop-blur-md border border-[#FBBF24]/20 rounded-3xl p-8 shadow-[0_0_30px_rgba(251,191,36,0.05)] hover:border-[#FBBF24]/40 transition-colors">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 bg-[#FBBF24]/20 rounded-2xl flex items-center justify-center border border-[#FBBF24]/30">
                                <TrendingUp className="text-[#FBBF24]" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Beneficios financieros</h3>
                        </div>

                        <ul className="space-y-6">
                            {financial.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <CheckCircle2 className="text-[#FBBF24] shrink-0 mt-1" size={20} />
                                    <span className="text-[#CBD5E1] text-lg font-light leading-relaxed">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Lifestyle Benefits */}
                    <div className="bg-[#1e293b]/50 backdrop-blur-md border border-[#22D3EE]/20 rounded-3xl p-8 shadow-[0_0_30px_rgba(34,211,238,0.05)] hover:border-[#22D3EE]/40 transition-colors">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 bg-[#22D3EE]/20 rounded-2xl flex items-center justify-center border border-[#22D3EE]/30">
                                <Heart className="text-[#22D3EE]" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Beneficios emocionales y de estilo de vida</h3>
                        </div>

                        <ul className="space-y-6">
                            {lifestyle.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <CheckCircle2 className="text-[#22D3EE] shrink-0 mt-1" size={20} />
                                    <span className="text-[#CBD5E1] text-lg font-light leading-relaxed">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="mt-16 text-center">
                    <a href="#formulario-registro" className="inline-flex items-center justify-center bg-[#FBBF24] hover:bg-[#F59E0B] text-[#022C22] font-extrabold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                        QUIERO CONOCER EL PROYECTO POR DENTRO
                    </a>
                </div>
            </div>
        </section>
    );
}
