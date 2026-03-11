import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLink = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D0D0D]/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleLink('#hero') }}
          className="flex items-center gap-3 group"
        >
          <img
            src="/logo.jpg"
            alt="J.R BarberStudio"
            className="h-10 w-10 rounded-full object-cover border border-[#C9A84C]/40 group-hover:border-[#C9A84C] transition-all"
          />
          <span
            className="text-[#F5F5F0] font-heading text-lg tracking-widest uppercase group-hover:text-[#C9A84C] transition-colors"
          >
            J.R <span className="text-[#C9A84C]">BarberStudio</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLink(link.href) }}
                className="font-body text-sm tracking-widest uppercase text-[#F5F5F0]/70 hover:text-[#C9A84C] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href={siteConfig.business.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading text-sm tracking-widest uppercase px-5 py-2.5 transition-all duration-200 hover:scale-105"
        >
          Reservar Cita
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#F5F5F0] hover:text-[#C9A84C] transition-colors p-1"
          aria-label="Menú"
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0D0D0D]/98 backdrop-blur-md border-t border-[#C9A84C]/20"
          >
            <ul className="flex flex-col px-6 py-4 gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleLink(link.href) }}
                    className="block py-3 font-body text-sm tracking-widest uppercase text-[#F5F5F0]/70 hover:text-[#C9A84C] transition-colors border-b border-[#2A2A2A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 pb-2">
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-[#C9A84C] hover:bg-[#E4C97A] text-[#0D0D0D] font-heading text-sm tracking-widest uppercase px-5 py-3 transition-all"
                >
                  Reservar Cita
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
