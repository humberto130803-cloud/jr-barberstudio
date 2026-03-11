import { motion } from 'framer-motion'
import { FiInstagram } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden isolate"
      style={{
        height: '100dvh',
        minHeight: '600px',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=80')`,
        }}
      />

      {/* Dark Overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-[#0D0D0D]/60 to-[#0D0D0D]/90" />
      {/* Gold accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        {/* Est badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span className="text-[#C9A84C] font-body text-xs tracking-[0.3em] uppercase">
            Est. 2022 · Panamá
          </span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-6xl md:text-8xl lg:text-9xl text-[#F5F5F0] tracking-widest uppercase leading-none mb-4"
        >
          J.R{' '}
          <span className="text-[#C9A84C]">Barber</span>
          <br />
          <span className="text-[#F5F5F0]/90 text-5xl md:text-7xl lg:text-8xl">Studio</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-body text-[#F5F5F0]/70 text-lg md:text-xl tracking-widest uppercase mb-12 max-w-md"
        >
          Barbería &amp; Mucho Más · Plaza Global Bank
        </motion.p>

        {/* Stars */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center gap-2 mb-10"
        >
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-[#C9A84C] fill-current" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
          <span className="text-[#F5F5F0]/80 font-body text-sm ml-2">5.0 en Google</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading tracking-widest uppercase px-8 py-4 text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#C9A84C]/30"
          >
            <BsWhatsapp size={18} />
            Reserva tu Cita
          </a>
          <a
            href={siteConfig.business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-[#F5F5F0]/30 hover:border-[#C9A84C] text-[#F5F5F0] hover:text-[#C9A84C] font-heading tracking-widest uppercase px-8 py-4 text-sm transition-all duration-200"
          >
            <FiInstagram size={18} />
            Ver en Instagram
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#F5F5F0]/40 font-body text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
        />
      </motion.div>
    </section>
  )
}
