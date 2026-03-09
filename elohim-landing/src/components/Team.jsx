import { ShieldCheck } from 'lucide-react';

export default function Team() {
    const team = [
        { name: "Directivo Uno", role: "CEO & Fundador", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop" },
        { name: "Directivo Dos", role: "Director Financiero", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop" },
        { name: "Directivo Tres", role: "Bienes Raíces", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop" },
    ];

    return (
        <section id="equipo" className="py-24 lg:py-32 bg-[#020617] border-t border-[#1e293b]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F9FAFB] uppercase tracking-tight mb-6">
                        ¿Quién está detrás del proyecto?
                    </h2>
                    <p className="text-xl text-[#CBD5E1] font-light leading-relaxed mb-4">
                        <strong className="text-[#FBBF24] font-semibold">Elohim Raymi</strong> es impulsado por un equipo de profesionales con experiencia en negocios, inmobiliaria y gestión de proyectos.
                    </p>
                    <div className="inline-flex items-center gap-2 bg-[#1e293b] border border-[#22D3EE]/30 px-6 py-3 rounded-full text-[#F9FAFB]">
                        <ShieldCheck className="text-[#22D3EE]" size={20} />
                        <span>Respaldados por <strong>INVICTUS Grupo Inmobiliario</strong></span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {team.map((member, idx) => (
                        <div key={idx} className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                            <img
                                src={member.img}
                                alt={member.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform">
                                <div className="w-10 h-1 bg-[#FBBF24] mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100"></div>
                                <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                                <p className="text-[#22D3EE] font-medium">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
