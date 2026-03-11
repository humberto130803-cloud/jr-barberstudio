import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { BsGoogle } from 'react-icons/bs'
import siteConfig from '../siteConfig'

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#C9A84C] fill-current" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

function initials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('')
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="py-24 bg-[#0D0D0D] relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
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
              Lo Que Dicen
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-[#F5F5F0] tracking-wide uppercase">
            Reseñas <span className="text-[#C9A84C]">Reales</span>
          </h2>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex flex-col items-center">
              <span className="font-heading text-7xl text-[#C9A84C] leading-none">5.0</span>
              <Stars />
              <div className="flex items-center gap-2 mt-2">
                <BsGoogle className="text-[#F5F5F0]/50" size={14} />
                <span className="font-body text-xs text-[#F5F5F0]/50 tracking-wider uppercase">
                  Calificación en Google
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#2A2A2A] border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 p-8 transition-all duration-300 group relative"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-6 font-heading text-7xl text-[#C9A84C]/10 group-hover:text-[#C9A84C]/20 transition-all leading-none select-none">
                "
              </div>

              {/* Stars */}
              <Stars count={review.rating} />

              {/* Text */}
              <p className="font-body text-[#F5F5F0]/75 text-sm leading-relaxed mt-4 mb-6 relative z-10">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#C9A84C]/10">
                <div className="w-9 h-9 rounded-full bg-[#C9A84C] flex items-center justify-center">
                  <span className="font-heading text-[#0D0D0D] text-xs font-bold">
                    {initials(review.name)}
                  </span>
                </div>
                <div>
                  <div className="font-heading text-sm text-[#F5F5F0] uppercase tracking-wide">
                    {review.name}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <BsGoogle className="text-[#F5F5F0]/30" size={10} />
                    <span className="font-body text-[#F5F5F0]/40 text-xs">Reseña de Google</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="font-body text-[#F5F5F0]/50 text-sm mb-4">
            ¿Ya nos visitaste? ¡Deja tu reseña en Google!
          </p>
          <a
            href="https://www.google.com/maps/search/J.R+BarberStudio+Panama"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#C9A84C]/30 hover:border-[#C9A84C] text-[#C9A84C] font-body text-xs tracking-widest uppercase px-6 py-3 transition-all duration-200 hover:bg-[#C9A84C]/10"
          >
            <BsGoogle size={14} />
            Ver en Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  )
}
