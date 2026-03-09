import { Building2, Globe, TrendingUp, BrickWall } from 'lucide-react';

export default function Opportunity() {
    const bullets = [
        {
            icon: <Building2 className="text-[#020617]" size={24} />,
            text: "Resort de lujo en una de las zonas turísticas más importantes de Sudamérica."
        },
        {
            icon: <Globe className="text-[#020617]" size={24} />,
            text: "Enfocado en turismo nacional e internacional de alto valor."
        },
        {
            icon: <TrendingUp className="text-[#020617]" size={24} />,
            text: "Apalancado por el crecimiento del turismo en Cusco y la construcción del aeropuerto internacional de Chinchero."
        },
        {
            icon: <BrickWall className="text-[#020617]" size={24} />,
            text: "Respaldo en un activo inmobiliario real, no solo en papel."
        }
    ];

    return (
        <section id="oportunidad" className="py-24 lg:py-32 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-[#FBBF24] to-[#22D3EE] rounded-[2rem] opacity-20 blur-lg"></div>
                        <img
                            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop"
                            alt="Conceptual Luxury Resort in the Andes"
                            className="relative w-full h-[400px] lg:h-[600px] object-cover rounded-3xl shadow-2xl"
                            loading="lazy"
                        />
                        {/* Small decorative overlay */}
                        <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#020617] rounded-full flex items-center justify-center">
                                    <TrendingUp className="text-[#FBBF24]" size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-[#0F172A]">Activo Inmobiliario Real</p>
                                    <p className="text-sm text-[#64748B]">Valle Sagrado de los Incas</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 space-y-8">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] leading-tight uppercase">
                            Nace <span className="text-[#FBBF24]">Elohim Raymi</span>: un resort en el Valle Sagrado, hecho para que los de aquí también seamos dueños
                        </h2>

                        <div className="space-y-6 text-lg text-[#334155] font-light">
                            <p>
                                Elohim Raymi es un <strong className="font-semibold text-[#0F172A]">proyecto hotelero de lujo</strong> en el Valle Sagrado de los Incas, en una ubicación estratégica dentro del circuito turístico Cusco – Ollantaytambo – Machu Picchu.
                            </p>
                            <p>
                                El modelo está diseñado para que inversionistas desde <strong className="font-semibold text-[#0F172A]">US$2,000</strong> puedan convertirse en <strong className="font-semibold text-[#0F172A]">accionistas del proyecto</strong>, participando tanto de la plusvalía del activo como de la rentabilidad del negocio hotelero una vez en operación.
                            </p>
                        </div>

                        <div className="space-y-4 pt-4">
                            {bullets.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#FBBF24] flex items-center justify-center shrink-0 shadow-md">
                                        {item.icon}
                                    </div>
                                    <p className="text-[#0F172A] font-medium pt-3 leading-snug">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
