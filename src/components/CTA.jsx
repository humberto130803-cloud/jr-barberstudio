import { motion } from 'framer-motion'
import { BsWhatsapp } from 'react-icons/bs'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="py-32 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/88" />

      {/* Gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <div className="w-2 h-2 bg-[#C9A84C] rotate-45" />
            <div className="h-px w-16 bg-[#C9A84C]" />
          </div>

          <h2 className="font-heading text-5xl md:text-7xl text-[#F5F5F0] tracking-wide uppercase leading-tight mb-6">
            Tu Próximo
            <br />
            <span className="text-[#C9A84C]">Mejor Corte</span>
            <br />
            Te Espera
          </h2>

          <p className="font-body text-[#F5F5F0]/70 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Reserva tu cita hoy y descubre por qué somos la barbería con{' '}
            <span className="text-[#C9A84C]">5.0 estrellas</span> en Panamá.
            Tu experiencia comienza con un mensaje.
          </p>

          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading tracking-widest uppercase px-12 py-5 text-base transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-[#C9A84C]/40"
          >
            <BsWhatsapp size={22} />
            Reserva Ahora
          </a>

          <p className="font-body text-[#F5F5F0]/40 text-xs mt-6 tracking-widest uppercase">
            Respuesta rápida · Sin compromiso
          </p>
        </motion.div>
      </div>
    </section>
  )
}
