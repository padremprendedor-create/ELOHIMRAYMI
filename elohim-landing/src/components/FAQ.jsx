import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
    const faqs = [
        {
            q: "¿Necesito mucha experiencia invirtiendo para participar?",
            a: "No. Explicamos el modelo desde cero, con lenguaje claro. Lo importante es que tengas interés real en invertir y un enfoque responsable."
        },
        {
            q: "¿Cuál es el monto mínimo para entrar?",
            a: "El modelo permite participar desde US$2,000. En la reunión 1 a 1 revisamos qué nivel de inversión tiene más sentido para ti."
        },
        {
            q: "¿Qué respaldo tengo como inversionista?",
            a: "Tu participación se formaliza mediante un paquete de acciones en el proyecto, con la documentación legal correspondiente y acceso a reportes periódicos."
        },
        {
            q: "¿Puedo ir a ver el terreno / proyecto?",
            a: "Sí. Organizamos visitas guiadas al terreno y, en fechas clave como el 28 de marzo, eventos presenciales para que conozcas de primera mano el proyecto y al equipo."
        },
        {
            q: "¿Qué pasa si decido no invertir después de la presentación?",
            a: "Nada. La presentación es 100% informativa. Nuestro objetivo es que tomes una decisión consciente, no apresurada."
        }
    ];

    const [openIdx, setOpenIdx] = useState(0);

    return (
        <section id="faq" className="py-24 lg:py-32 bg-[#F8FAFC]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] uppercase tracking-tight">
                        Preguntas <span className="text-[#FBBF24]">frecuentes</span> de nuevos inversionistas
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => {
                        const isOpen = openIdx === idx;
                        return (
                            <div
                                key={idx}
                                className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 shadow-sm ${isOpen ? 'border-[#22D3EE] ring-1 ring-[#22D3EE]/20' : 'border-gray-200 hover:border-gray-300'}`}
                            >
                                <button
                                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                                    className="w-full text-left px-6 py-5 flex items-center justify-between bg-white focus:outline-none"
                                >
                                    <h3 className="text-[#0F172A] font-bold text-lg pr-8">{faq.q}</h3>
                                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#22D3EE]/10 text-[#22D3EE]' : 'bg-gray-100 text-gray-500'}`}>
                                        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </div>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    <div className="px-6 pb-6 pt-2">
                                        <p className="text-[#64748B] text-lg font-light leading-relaxed border-t border-gray-100 pt-4">
                                            {faq.a}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
