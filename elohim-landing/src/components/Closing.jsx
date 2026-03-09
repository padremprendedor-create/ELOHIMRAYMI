import { ArrowRight, MapPin, DollarSign, Calendar } from 'lucide-react';

export default function Closing() {
    return (
        <section className="relative py-24 lg:py-32 bg-[#020617] overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">

            {/* Background Image Overlay */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=2676&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-overlay"></div>

            {/* Dark gradient mapping */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#0B1120]/80 to-[#020617]"></div>

            {/* Decorative Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FBBF24]/10 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-10 uppercase tracking-tighter">
                    Los primeros socios <br className="hidden sm:block" />son los que <span className="text-[#FBBF24] bg-none">más ganan</span>
                </h2>

                <div className="space-y-6 text-lg sm:text-xl text-[#CBD5E1] font-light leading-relaxed max-w-3xl mx-auto mb-16">
                    <p>
                        Durante décadas, el mundo ha venido a Cusco a admirar nuestra tierra mientras otros se llevaban la mayor parte de las ganancias.
                    </p>
                    <p>
                        Con Elohim Raymi, queremos que <strong className="font-semibold text-white">los próximos dueños del Resort sean los de aquí</strong>: cusqueños, peruanos y aliados que creen en el potencial del Valle Sagrado.
                    </p>
                    <p className="italic font-medium text-[#22D3EE]">
                        Si estás buscando una oportunidad real para poner tu dinero en un proyecto con visión, respaldo y alma, este puede ser tu momento.
                    </p>
                </div>

                <div className="bg-[#1e293b]/60 backdrop-blur-xl border border-[#334155] rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto mb-12 shadow-2xl flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[#334155] justify-center items-center text-left">
                    <div className="flex items-center gap-3 p-4">
                        <MapPin className="text-[#22D3EE] shrink-0" size={24} />
                        <span className="text-[#F9FAFB] font-medium text-sm">Proyecto hotelero en el Valle Sagrado de los Incas</span>
                    </div>
                    <div className="flex items-center gap-3 p-4">
                        <DollarSign className="text-[#22C55E] shrink-0" size={24} />
                        <span className="text-[#F9FAFB] font-medium text-sm">Inversión desde <strong className="text-white">US$2,000</strong></span>
                    </div>
                    <div className="flex items-center gap-3 p-4">
                        <Calendar className="text-[#FBBF24] shrink-0" size={24} />
                        <span className="text-[#F9FAFB] font-medium text-sm">Lanzamiento oficial en Cusco el <strong className="text-white">28 de marzo</strong><br /> <span className="text-xs text-gray-400">(acceso prioritario para registrados)</span></span>
                    </div>
                </div>

                <div>
                    <a
                        href="#formulario-registro"
                        className="inline-flex items-center justify-center w-full sm:w-auto bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-[#022C22] font-black px-8 py-5 rounded-full text-lg sm:text-xl transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] border border-[#FCD34D]"
                    >
                        QUIERO RECIBIR LA PRESENTACIÓN PARA INVERSIONISTAS
                        <ArrowRight className="ml-3" size={24} />
                    </a>
                    <p className="mt-6 text-sm text-[#94a3b8] max-w-xl mx-auto">
                        Completa el formulario y uno de nuestros asesores te enviará el material completo y te contactará para resolver tus dudas sin compromiso.
                    </p>
                </div>

            </div>
        </section>
    );
}
