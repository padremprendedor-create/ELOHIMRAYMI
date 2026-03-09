import { useState, useRef, useEffect } from 'react';
import { CheckCircle2, ShieldCheck, ArrowRight, ChevronDown, Search } from 'lucide-react';

const countriesData = [
    { code: 'PE', prefix: '+51', name: 'Perú', flag: '🇵🇪', cities: ['Cuzco', 'Lima', 'Arequipa', 'Trujillo', 'Chiclayo', 'Piura', 'Huancayo', 'Tacna', 'Iquitos', 'Juliaca'] },
    { code: 'CL', prefix: '+56', name: 'Chile', flag: '🇨🇱', cities: ['Santiago', 'Valparaíso', 'Concepción', 'La Serena', 'Antofagasta', 'Temuco'] },
    { code: 'CO', prefix: '+57', name: 'Colombia', flag: '🇨🇴', cities: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Cúcuta', 'Bucaramanga'] },
    { code: 'MX', prefix: '+52', name: 'México', flag: '🇲🇽', cities: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Puebla', 'Cancún', 'Mérida', 'Tijuana'] },
    { code: 'AR', prefix: '+54', name: 'Argentina', flag: '🇦🇷', cities: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'Tucumán', 'La Plata', 'Mar del Plata'] },
    { code: 'US', prefix: '+1', name: 'Estados Unidos', flag: '🇺🇸', cities: ['New York', 'Los Angeles', 'Miami', 'Chicago', 'Houston', 'Phoenix'] },
    { code: 'ES', prefix: '+34', name: 'España', flag: '🇪🇸', cities: ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Zaragoza', 'Málaga'] },
    { code: 'EC', prefix: '+593', name: 'Ecuador', flag: '🇪🇨', cities: ['Quito', 'Guayaquil', 'Cuenca', 'Santo Domingo', 'Machala'] },
    { code: 'BO', prefix: '+591', name: 'Bolivia', flag: '🇧🇴', cities: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Sucre', 'Oruro'] },
    { code: 'BR', prefix: '+55', name: 'Brasil', flag: '🇧🇷', cities: ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza'] },
];

export default function Hero() {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        countryCode: 'PE',
        whatsappNumber: '',
        rango: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countrySearch, setCountrySearch] = useState('');

    const [isCityOpen, setIsCityOpen] = useState(false);
    const [citySearch, setCitySearch] = useState('Cuzco');

    const countryRef = useRef(null);
    const cityRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (countryRef.current && !countryRef.current.contains(event.target)) {
                setIsCountryOpen(false);
            }
            if (cityRef.current && !cityRef.current.contains(event.target)) {
                setIsCityOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedCountryObj = countriesData.find(c => c.code === formData.countryCode) || countriesData[0];

    const filteredCountries = countriesData.filter(c =>
        c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
        c.prefix.includes(countrySearch)
    );

    const availableCities = selectedCountryObj?.cities || [];
    const filteredCities = availableCities.filter(city =>
        city.toLowerCase().includes(citySearch.toLowerCase())
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.whatsappNumber || !citySearch) {
            alert("Por favor completa tu número de WhatsApp y tu ciudad.");
            return;
        }

        try {
            const whatsappCompleto = `${selectedCountryObj.prefix} ${formData.whatsappNumber}`;

            const response = await fetch('https://clase-easypanel-n8n.zycrzt.easypanel.host/webhook/invictuscusco', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: formData.nombre,
                    email: formData.email,
                    whatsapp: whatsappCompleto,
                    ciudad: citySearch,
                    rango: formData.rango,
                    source: 'landing_page_elohim_raymi',
                    timestamp: new Date().toISOString()
                }),
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData({ nombre: '', email: '', countryCode: 'PE', whatsappNumber: '', rango: '' });
                setCitySearch('');
                setTimeout(() => {
                    setSubmitted(false);
                }, 5000);
            } else {
                console.error('Error al enviar los datos');
                alert('Hubo un error al procesar tu solicitud. Por favor, inténtalo de nuevo.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('Error de conexión. Por favor, verifica tu internet e inténtalo de nuevo.');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section
            id="inicio"
            className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
        >
            {/* Background gradients and glows */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#020617] to-[#0B1120] -z-20"></div>

            {/* Simulating image overlay with gradient */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543888566-646f059c1c5e?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-20 mix-blend-overlay -z-20"></div>

            {/* Cyan/Green glow effects */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#22C55E]/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                    {/* Left Column: Copy */}
                    <div className="col-span-1 lg:col-span-7 space-y-8 animate-fade-in-up">
                        <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-[#F9FAFB] leading-tight uppercase tracking-tight">
                            Sé copropietario de un <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FBBF24] to-[#F59E0B]">Resort de Lujo</span> en el Valle Sagrado desde US$2,000
                        </h1>

                        <p className="text-lg sm:text-xl text-[#e2e8f0] font-light leading-relaxed max-w-2xl">
                            Conoce <strong className="font-semibold text-white">Elohim Raymi</strong>, un proyecto hotelero en el Valle Sagrado de los Incas diseñado para que los CUSQUEÑOS y peruanos puedan participar en la riqueza del turismo internacional, no solo mirarla desde lejos.
                        </p>

                        <ul className="space-y-4">
                            {[
                                "Inversión respaldada por un proyecto hotelero en el Valle Sagrado.",
                                "Modelo de accionariado accesible desde US$2,000.",
                                "Proyecciones de rentabilidad anual entre 8% y 15%.",
                                "Beneficios exclusivos para socios: noches de estadía, prioridad en futuras etapas y más."
                            ].map((bullet, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-[#FBBF24] shrink-0 mt-1" size={24} />
                                    <span className="text-[#F8FAFC] font-medium">{bullet}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="pt-4">
                            <a
                                href="#formulario-registro"
                                className="inline-flex items-center justify-center w-full sm:w-auto bg-[#FBBF24] hover:bg-[#F59E0B] text-[#022C22] font-extrabold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                            >
                                QUIERO CONOCER EL PROYECTO POR DENTRO
                                <ArrowRight className="ml-2" size={20} />
                            </a>
                            <p className="mt-4 text-sm text-[#94a3b8]">
                                Déjanos tus datos para acceder a la <strong className="text-white">presentación privada para inversionistas</strong> y recibir el <strong className="text-white">dossier completo del proyecto</strong>.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Form Formulario */}
                    <div className="col-span-1 lg:col-span-5 relative" id="formulario-registro">
                        <div className="bg-[#0f172a]/80 backdrop-blur-xl border border-[#22D3EE]/40 rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-white mb-2">Accede a la presentación</h3>
                                <p className="text-[#94a3b8] text-sm">Completa tus datos para recibir el dossier oficial.</p>
                            </div>

                            {submitted ? (
                                <div className="bg-[#22C55E]/20 border border-[#22C55E] text-[#22C55E] p-6 rounded-2xl text-center">
                                    <CheckCircle2 className="mx-auto mb-3" size={48} />
                                    <h4 className="font-bold text-lg mb-1">¡Registro exitoso!</h4>
                                    <p className="text-sm">En breve nuestro equipo te contactará para agendar la presentación privada.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Nombre completo <span className="text-[#22D3EE]">*</span></label>
                                        <input required type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="w-full bg-[#1e293b] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] transition-colors" placeholder="Ej. Juan Pérez" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Email <span className="text-[#22D3EE]">*</span></label>
                                        <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-[#1e293b] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] transition-colors" placeholder="tu@correo.com" />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">WhatsApp <span className="text-[#22D3EE]">*</span></label>
                                        <div className="flex gap-2 relative">
                                            {/* Selector de Prefijo de País */}
                                            <div className="w-[120px] shrink-0 relative" ref={countryRef}>
                                                <button
                                                    type="button"
                                                    onClick={() => setIsCountryOpen(!isCountryOpen)}
                                                    className="w-full h-full flex items-center justify-between bg-[#1e293b] border border-gray-700 rounded-xl px-3 py-3 text-white focus:outline-none focus:border-[#FBBF24] transition-colors ring-0"
                                                >
                                                    <span className="truncate flex items-center gap-1">
                                                        {selectedCountryObj.flag} <span className="text-sm font-medium text-gray-300">{selectedCountryObj.prefix}</span>
                                                    </span>
                                                    <ChevronDown size={14} className={`text-gray-400 shrink-0 transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} />
                                                </button>

                                                {isCountryOpen && (
                                                    <div className="absolute z-50 top-full left-0 mt-1 w-[240px] bg-[#1e293b] border border-gray-700 rounded-xl shadow-2xl overflow-hidden">
                                                        <div className="p-2 border-b border-gray-700">
                                                            <div className="relative">
                                                                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                                                <input
                                                                    type="text"
                                                                    autoFocus
                                                                    className="w-full bg-[#0f172a] text-white text-sm rounded-lg pl-8 pr-3 py-2 border border-gray-600 focus:outline-none focus:border-[#FBBF24]"
                                                                    placeholder="Buscar país..."
                                                                    value={countrySearch}
                                                                    onChange={(e) => setCountrySearch(e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="max-h-48 overflow-y-auto custom-scrollbar">
                                                            {filteredCountries.map(c => (
                                                                <button
                                                                    key={c.code}
                                                                    type="button"
                                                                    className="w-full text-left px-3 py-2.5 text-sm text-gray-300 hover:bg-[#334155] hover:text-white flex items-center gap-2"
                                                                    onClick={() => {
                                                                        setFormData({ ...formData, countryCode: c.code });
                                                                        setCitySearch('');
                                                                        setIsCountryOpen(false);
                                                                        setCountrySearch('');
                                                                    }}
                                                                >
                                                                    <span className="text-base shrink-0">{c.flag}</span>
                                                                    <span className="truncate">{c.name}</span>
                                                                    <span className="text-gray-400 font-mono text-xs ml-auto shrink-0">{c.prefix}</span>
                                                                </button>
                                                            ))}
                                                            {filteredCountries.length === 0 && (
                                                                <div className="px-3 py-4 text-sm text-gray-500 text-center">País no encontrado</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Input de Número */}
                                            <input
                                                required
                                                type="tel"
                                                name="whatsappNumber"
                                                value={formData.whatsappNumber}
                                                onChange={handleChange}
                                                pattern="[0-9]{8,12}"
                                                title="Ingresa un número válido de al menos 9 dígitos"
                                                maxLength={15}
                                                className="w-full bg-[#1e293b] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] transition-colors"
                                                placeholder="Ej. 999 123 456"
                                            />
                                        </div>
                                    </div>

                                    <div className="relative" ref={cityRef}>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Ciudad <span className="text-[#22D3EE]">*</span></label>
                                        <div
                                            className="w-full bg-[#1e293b] border border-gray-700 rounded-xl flex items-center px-4 py-3 focus-within:border-[#FBBF24] focus-within:ring-1 focus-within:ring-[#FBBF24] transition-colors cursor-text"
                                            onClick={() => setIsCityOpen(true)}
                                        >
                                            <input
                                                required
                                                type="text"
                                                className="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none"
                                                placeholder={`Ej. ${selectedCountryObj?.cities[0] || 'Lima'}...`}
                                                value={citySearch}
                                                onChange={(e) => {
                                                    setCitySearch(e.target.value);
                                                    setIsCityOpen(true);
                                                }}
                                                onFocus={() => setIsCityOpen(true)}
                                            />
                                            <ChevronDown size={16} className={`text-gray-400 shrink-0 cursor-pointer transition-transform ${isCityOpen ? 'rotate-180' : ''}`} onClick={(e) => { e.stopPropagation(); setIsCityOpen(!isCityOpen); }} />
                                        </div>

                                        {isCityOpen && (
                                            <div className="absolute z-50 top-[76px] left-0 mt-1 w-full bg-[#1e293b] border border-gray-700 rounded-xl shadow-2xl overflow-hidden">
                                                <div className="max-h-48 overflow-y-auto py-1 custom-scrollbar">
                                                    {filteredCities.length > 0 ? (
                                                        filteredCities.map(city => (
                                                            <button
                                                                key={city}
                                                                type="button"
                                                                className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-[#334155] hover:text-[#FBBF24] transition-colors"
                                                                onClick={() => {
                                                                    setCitySearch(city);
                                                                    setIsCityOpen(false);
                                                                }}
                                                            >
                                                                {city}
                                                            </button>
                                                        ))
                                                    ) : (
                                                        <div className="px-4 py-3 text-sm flex justify-between items-center text-gray-400 bg-[#0f172a]/50">
                                                            <span>Usar "{citySearch}"</span>
                                                            <button type="button" className="text-[#22D3EE] font-medium hover:text-[#0ea5e9] bg-[#22D3EE]/10 px-3 py-1.5 rounded-md" onClick={() => setIsCityOpen(false)}>Aceptar</button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">Rango aproximado de inversión <span className="text-[#22D3EE]">*</span></label>
                                        <select required name="rango" value={formData.rango} onChange={handleChange} className="w-full bg-[#1e293b] border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FBBF24] focus:ring-1 focus:ring-[#FBBF24] transition-colors appearance-none">
                                            <option value="" disabled>Selecciona un rango</option>
                                            <option value="US$2,000 – US$10,000">US$2,000 – US$10,000</option>
                                            <option value="US$10,000 – US$50,000">US$10,000 – US$50,000</option>
                                            <option value="Más de US$50,000">Más de US$50,000</option>
                                        </select>
                                    </div>

                                    <button type="submit" className="w-full bg-gradient-to-r from-[#22D3EE] to-[#0ea5e9] hover:from-[#0ea5e9] hover:to-[#0284c7] text-white font-bold py-3.5 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all">
                                        SOLICITAR INFORMACIÓN
                                    </button>
                                </form>
                            )}

                            <div className="mt-5 flex items-start gap-2 text-xs text-[#64748B]">
                                <ShieldCheck className="shrink-0 text-[#22C55E]" size={16} />
                                <p>
                                    🔒 Cuidamos tus datos. Solo los usaremos para enviarte la información del proyecto y coordinar tu acceso a la presentación para inversionistas.
                                </p>
                            </div>
                        </div>

                        {/* Decors */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-[linear-gradient(135deg,transparent_50%,#FBBF24_50%)] rounded-tr-3xl opacity-20 pointer-events-none"></div>
                        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[linear-gradient(315deg,transparent_50%,#22D3EE_50%)] rounded-bl-3xl opacity-20 pointer-events-none"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
