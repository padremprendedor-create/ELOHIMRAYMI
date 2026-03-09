import { ArrowRight } from 'lucide-react';

export default function Problem() {
    return (
        <section id="problema" className="relative py-24 lg:py-32 bg-[#020617] overflow-hidden">
            {/* Background with desaturated image */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=2676&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-luminosity"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-10 uppercase tracking-tight">
                    Cusco es la capital del mundo, pero… <span className="text-[#FBBF24]">¿de quién son los hoteles?</span>
                </h2>

                <div className="space-y-6 text-lg sm:text-xl text-[#CBD5E1] font-light leading-relaxed mb-12 text-left sm:text-center">
                    <p>
                        Cada año, millones de turistas llegan a Cusco y al Valle Sagrado a maravillarse con nuestra tierra.
                    </p>
                    <p>
                        Sin embargo, <strong className="font-semibold text-white">gran parte de esa riqueza termina en Lima o en cadenas extranjeras</strong>, mientras muchos cusqueños y peruanos solo miran desde fuera.
                    </p>
                    <p>
                        Es momento de que una parte de esos ingresos se quede <strong className="font-semibold text-white">en casa</strong>, respaldando a familias, profesionales y emprendedores de la región.
                    </p>
                </div>

                <div className="bg-[#1e293b]/50 border border-[#334155] rounded-2xl p-8 mb-10 shadow-xl backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#22D3EE] transition-all duration-500 group-hover:w-full group-hover:opacity-10 opacity-100"></div>
                    <p className="text-xl sm:text-2xl font-medium text-white italic relative z-10">
                        No se trata solo de invertir en un hotel.<br className="hidden sm:block" />
                        Se trata de <strong className="text-[#22D3EE] font-bold">recuperar el control del Valle Sagrado</strong> y de participar en el crecimiento turístico de nuestra propia tierra.
                    </p>
                </div>

                <a
                    href="#formulario-registro"
                    className="inline-flex items-center text-[#FBBF24] hover:text-[#F59E0B] font-semibold text-lg transition-colors group"
                >
                    👉 <span className="ml-2 italic underline decoration-1 underline-offset-4 pointer-events-auto">Si quieres ser parte de los que toman acción, déjanos tus datos arriba y conoce el proyecto a fondo.</span>
                </a>
            </div>
        </section>
    );
}
