import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#020617] pt-16 pb-8 border-t border-gray-800/50" id="contacto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 lg:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                                <img src="/logo-elohim.jpeg" alt="Logo Elohim Raymi" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[#FBBF24] font-bold text-xl leading-none tracking-wide">INVICTUS</span>
                                <span className="text-[#94a3b8] text-xs font-medium">Grupo Inmobiliario</span>
                            </div>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            Proyecto Elohim Raymi – Valle Sagrado de los Incas. Una oportunidad única de inversión respaldada por activos inmobiliarios en una de las maravillas del mundo.
                        </p>
                        <p className="text-xs text-gray-500 max-w-md">
                            Toda inversión implica riesgos. En la presentación para inversionistas detallamos tanto el potencial de rentabilidad como los riesgos asociados para que puedas decidir con información completa.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Contacto</h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="mailto:inversiones@invictus.com" className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors">
                                    <Mail size={18} />
                                    <span>inversiones@invictus.com</span>
                                </a>
                            </li>
                            <li>
                                <a href="tel:+51999999999" className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors">
                                    <Phone size={18} />
                                    <span>+51 999 999 999</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 px-4 py-2 rounded-full font-medium transition-colors border border-[#25D366]/30 mt-2">
                                    <MessageCircle size={18} />
                                    <span>WhatsApp Business</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Legal</h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">Política de privacidad</a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors">Términos y condiciones</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} INVICTUS Grupo Inmobiliario. Todos los derechos reservados.</p>
                    <p className="mt-2 md:mt-0">Diseñado para el éxito financiero.</p>
                </div>
            </div>
        </footer>
    );
}
