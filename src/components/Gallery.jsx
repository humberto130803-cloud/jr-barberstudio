import { motion } from 'framer-motion'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80',
    alt: 'Corte de cabello profesional',
  },
  {
    src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80',
    alt: 'Barbero profesional en acción',
  },
  {
    src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80',
    alt: 'Interior de barbería premium',
  },
  {
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80',
    alt: 'Arreglo de barba',
  },
  {
    src: 'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=600&q=80',
    alt: 'Estilo y precisión',
  },
  {
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80',
    alt: 'Ambiente premium de barbería',
  },
]

export default function Gallery() {
  return (
    <section className="py-24 bg-[#2A2A2A] relative overflow-hidden">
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
              Nuestra Esencia
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-[#F5F5F0] tracking-wide uppercase">
            El <span className="text-[#C9A84C]">Ambiente</span>
          </h2>
          <p className="font-body text-[#F5F5F0]/60 mt-4 max-w-lg mx-auto text-base">
            La experiencia J.R BarberStudio va más allá del corte — es el ambiente, la atención y la precisión.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden isolate group ${
                i === 0 || i === 5 ? 'md:col-span-1 row-span-1' : ''
              }`}
              style={{ WebkitTransform: 'translateZ(0)' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-52 md:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-[#0D0D0D]/0 group-hover:bg-[#0D0D0D]/40 transition-all duration-300" />
              {/* Gold corner accent */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/60 transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-body text-[#F5F5F0]/50 text-sm mb-4">
            Síguenos para ver más de nuestro trabajo
          </p>
          <a
            href="https://www.instagram.com/j.rbarberstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#C9A84C]/30 hover:border-[#C9A84C] text-[#C9A84C] font-body text-xs tracking-widest uppercase px-6 py-3 transition-all duration-200 hover:bg-[#C9A84C]/10"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @j.rbarberstudio
          </a>
        </motion.div>
      </div>
    </section>
  )
}
