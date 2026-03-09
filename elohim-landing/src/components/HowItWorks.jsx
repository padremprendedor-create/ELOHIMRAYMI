import { Info, FileText, Users, Handshake, TrendingUp } from 'lucide-react';

export default function HowItWorks() {
    const steps = [
        {
            num: "1",
            title: "Paso 1 – Conoce el proyecto",
            desc: "Te registras en esta página y recibes el dossier del proyecto + acceso a una presentación privada para inversionistas (online o presencial).",
            icon: <FileText size={24} className="text-white" />
        },
        {
            num: "2",
            title: "Paso 2 – Reunión 1 a 1",
            desc: "Agendas una reunión con nuestro equipo para revisar tus dudas, montos de inversión y estructura legal de la participación.",
            icon: <Users size={24} className="text-white" />
        },
        {
            num: "3",
            title: "Paso 3 – Adquieres tus acciones",
            desc: "Definido el monto, se firma la documentación correspondiente y se realiza el aporte para adquirir tu paquete de acciones (desde US$2,000).",
            icon: <Handshake size={24} className="text-white" />
        },
        {
            num: "4",
            title: "Paso 4 – Siguientes etapas del proyecto",
            desc: "Te mantienes informado del avance del proyecto, etapas de construcción y, en su momento, del inicio de operaciones y distribución de utilidades según corresponda.",
            icon: <TrendingUp size={24} className="text-white" />
        }
    ];

    return (
        <section id="como-funciona" className="py-24 lg:py-32 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] uppercase tracking-tight mb-6">
                        ¿Cómo puedes <span className="text-[#FBBF24]">convertirte en socio</span> del resort?
                    </h2>
                    <p className="text-lg text-[#64748B] font-light leading-relaxed">
                        Hemos creado un modelo pensado para que tanto inversionistas experimentados como quienes recién están empezando puedan participar con claridad y transparencia.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                    {/* Timeline connecting line (desktop only) */}
                    <div className="hidden lg:block absolute top-[60px] left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#CBD5E1] to-transparent -z-10"></div>

                    {steps.map((step, idx) => (
                        <div key={idx} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 relative">
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#020617] rounded-full flex items-center justify-center font-bold text-[#FBBF24] border-4 border-[#F8FAFC]">
                                {step.num}
                            </div>
                            <div className="w-14 h-14 bg-gradient-to-br from-[#22D3EE] to-[#0ea5e9] rounded-2xl flex items-center justify-center mx-auto mt-6 mb-6 shadow-lg">
                                {step.icon}
                            </div>
                            <h3 className="text-[#0F172A] font-bold text-xl text-center mb-4">{step.title}</h3>
                            <p className="text-[#64748B] text-center text-sm leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 shadow-sm max-w-4xl mx-auto">
                    <div className="w-10 h-10 bg-[#3B82F6] rounded-full flex items-center justify-center shrink-0">
                        <Info className="text-white" size={20} />
                    </div>
                    <div>
                        <p className="text-[#1E3A8A] font-medium text-sm leading-relaxed">
                            <strong className="font-bold">📌 Importante:</strong> Toda inversión implica riesgos. En la presentación para inversionistas detallamos tanto el potencial de rentabilidad como los riesgos asociados para que puedas decidir con información completa.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
