import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-stone-950 border-t border-stone-900 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="mb-6">
                            <img
                                src="/images/logo.png?v=3"
                                alt="Marmolería Santa Catalina"
                                className="h-16 w-auto object-contain"
                            />
                        </div>
                        <p className="text-stone-400 text-sm leading-relaxed">
                            Más de 30 años transformando piedra natural en superficies únicas para hogares de Córdoba.
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-medium mb-4">Contacto</h4>
                        <ul className="space-y-3 text-sm text-stone-400">
                            <li className="flex items-center gap-2">
                                <MapPin size={16} className="text-amber-600" />
                                Ruta Provincial E-98, Valle Hermoso
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={16} className="text-amber-600" />
                                +54 9 3543 54-0831
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail size={16} className="text-amber-600" />
                                info@marmoleriasantacatalina.com
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="text-white font-medium mb-4">Horarios</h4>
                        <ul className="space-y-3 text-sm text-stone-400">
                            <li className="flex items-center gap-2">
                                <Clock size={16} className="text-amber-600" />
                                Lun - Vie: 8:00 - 17:00
                            </li>
                            <li className="flex items-center gap-2">
                                <Clock size={16} className="text-amber-600" />
                                Sábados: 8:00 - 12:00
                            </li>
                            <li className="text-stone-600">Domingos: Cerrado</li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-white font-medium mb-4">Seguinos</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:bg-amber-600 hover:text-white transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:bg-amber-600 hover:text-white transition-all">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-stone-600 text-sm">
                        © 2024 Marmolería Santa Catalina. Todos los derechos reservados.
                    </p>
                    <p className="text-stone-600 text-sm">
                        Valle Hermoso, Córdoba, Argentina
                    </p>
                </div>
            </div>
        </footer>
    )
}