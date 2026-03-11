import { motion } from 'framer-motion'
import { GiScissors, GiRazor } from 'react-icons/gi'
import { FiTarget, FiPackage, FiPlus, FiSliders } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import siteConfig from '../siteConfig'

const iconMap = {
  scissors: GiScissors,
  razor: GiRazor,
  blade: FiSliders,
  design: FiTarget,
  combo: FiPackage,
  plus: FiPlus,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="py-24 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/92" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] font-body text-xs tracking-[0.3em] uppercase">
              Lo Que Hacemos
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-[#F5F5F0] tracking-wide uppercase">
            Nuestros <span className="text-[#C9A84C]">Servicios</span>
          </h2>
          <p className="font-body text-[#F5F5F0]/60 mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Cada servicio es ejecutado con precisión, dedicación y el estilo que te representa.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FiPlus
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#2A2A2A]/80 backdrop-blur-sm border border-[#C9A84C]/10 hover:border-[#C9A84C]/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C9A84C]/10"
              >
                {/* Icon */}
                <div className="mb-5">
                  <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/30 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/10 transition-all duration-300">
                    <Icon className="text-[#C9A84C]" size={22} />
                  </div>
                </div>

                {/* Number */}
                <div className="absolute top-6 right-6 font-heading text-6xl text-[#C9A84C]/5 group-hover:text-[#C9A84C]/10 transition-all font-bold leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </div>

                <h3 className="font-heading text-xl tracking-wide uppercase text-[#F5F5F0] mb-3 group-hover:text-[#C9A84C] transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-[#F5F5F0]/60 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom gold line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/40 transition-all duration-300" />
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading tracking-widest uppercase px-10 py-4 text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#C9A84C]/30"
          >
            <BsWhatsapp size={18} />
            Reservar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
