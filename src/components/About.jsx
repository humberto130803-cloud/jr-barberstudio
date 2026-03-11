import { motion } from 'framer-motion'
import { BsWhatsapp } from 'react-icons/bs'
import siteConfig from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0D0D0D] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=900&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-transparent to-[#0D0D0D]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="/barbershop.jpg"
                alt="J.R BarberStudio interior"
                className="w-full h-[500px] object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C9A84C]" />
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#C9A84C]" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-[#C9A84C] px-6 py-4 text-center shadow-xl shadow-black/50"
            >
              <span className="block font-heading text-3xl font-bold text-[#0D0D0D] leading-none">
                Est.
              </span>
              <span className="block font-heading text-4xl font-bold text-[#0D0D0D] leading-none">
                2022
              </span>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#C9A84C]" />
              <span className="text-[#C9A84C] font-body text-xs tracking-[0.3em] uppercase">
                Quiénes Somos
              </span>
            </div>

            <h2 className="font-heading text-5xl md:text-6xl text-[#F5F5F0] tracking-wide uppercase leading-tight mb-6">
              Más Que un
              <br />
              <span className="text-[#C9A84C]">Corte</span>
            </h2>

            <p className="font-body text-[#F5F5F0]/70 text-base leading-relaxed mb-6">
              En J.R BarberStudio no solo cortamos cabello — creamos una experiencia.
              Desde 2022, hemos construido un espacio donde cada cliente recibe atención
              de primer nivel, técnica impecable y el ambiente de un verdadero Barber Studio.
            </p>

            <p className="font-body text-[#F5F5F0]/70 text-base leading-relaxed mb-10">
              Ubicados en Plaza Global Bank, en el corazón de Panamá, somos la opción
              preferida de hombres que valoran la calidad, la profesionalidad y el detalle.
              Con más de 13,000 seguidores en Instagram y una calificación perfecta de{' '}
              <span className="text-[#C9A84C] font-semibold">5.0 estrellas en Google</span>,
              nuestros resultados hablan por sí solos.
            </p>

            {/* Key stats */}
            <div className="grid grid-cols-3 gap-6 mb-10 pb-10 border-b border-[#2A2A2A]">
              {[
                { num: '3+', label: 'Años de experiencia' },
                { num: '5★', label: 'Calificación Google' },
                { num: '13K', label: 'Seguidores IG' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="font-heading text-3xl text-[#C9A84C] leading-none">{stat.num}</div>
                  <div className="font-body text-xs text-[#F5F5F0]/50 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading tracking-widest uppercase px-8 py-4 text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#C9A84C]/30"
            >
              <BsWhatsapp size={18} />
              Reserva tu Cita
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
