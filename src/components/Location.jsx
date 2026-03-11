import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiPhone } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#2A2A2A] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] font-body text-xs tracking-[0.3em] uppercase">
              Dónde Estamos
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-[#F5F5F0] tracking-wide uppercase">
            Visítanos <span className="text-[#C9A84C]">Hoy</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden isolate"
            style={{ WebkitTransform: 'translateZ(0)' }}
          >
            <div className="aspect-[4/3] bg-[#0D0D0D] border border-[#C9A84C]/20 flex items-center justify-center relative overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.0!2d-79.5168!3d8.9943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f3aefce9b1%3A0xf6c78f95b58ef7b2!2sJ.R%20BarberStudio!5e0!3m2!1ses!2spa!4v1678886400000"
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', inset: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="J.R BarberStudio Ubicación"
              />
            </div>
            {/* Gold accent */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C9A84C]" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex-shrink-0 border border-[#C9A84C]/30 flex items-center justify-center">
                <FiMapPin className="text-[#C9A84C]" size={18} />
              </div>
              <div>
                <h3 className="font-heading text-sm tracking-widest uppercase text-[#C9A84C] mb-1">
                  Dirección
                </h3>
                <p className="font-body text-[#F5F5F0]/80 text-sm leading-relaxed">
                  Plaza Global Bank<br />
                  Panamá, Provincia de Panamá
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex-shrink-0 border border-[#C9A84C]/30 flex items-center justify-center">
                <FiClock className="text-[#C9A84C]" size={18} />
              </div>
              <div>
                <h3 className="font-heading text-sm tracking-widest uppercase text-[#C9A84C] mb-2">
                  Horario
                </h3>
                <div className="space-y-2">
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between gap-6">
                      <span className="font-body text-[#F5F5F0]/60 text-sm">{h.day}</span>
                      <span className={`font-body text-sm ${h.time === 'Próximamente' ? 'text-[#F5F5F0]/30 italic' : 'text-[#F5F5F0]/80'}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="font-body text-[#F5F5F0]/40 text-xs mt-3 italic">
                  * Contacta para confirmar horario completo
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 flex-shrink-0 border border-[#C9A84C]/30 flex items-center justify-center">
                <FiPhone className="text-[#C9A84C]" size={18} />
              </div>
              <div>
                <h3 className="font-heading text-sm tracking-widest uppercase text-[#C9A84C] mb-1">
                  Teléfono
                </h3>
                <a
                  href={`tel:+507${siteConfig.business.phone.replace(/-/g, '')}`}
                  className="font-body text-[#F5F5F0]/80 text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-4">
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading tracking-widest uppercase px-8 py-4 text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#C9A84C]/30 justify-center"
              >
                <BsWhatsapp size={18} />
                Reserva tu Cita por WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
