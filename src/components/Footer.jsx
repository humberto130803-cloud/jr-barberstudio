import { FiInstagram, FiMapPin, FiPhone } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import siteConfig from '../siteConfig'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0D0D0D] border-t border-[#C9A84C]/20 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt="J.R BarberStudio"
                className="h-10 w-10 rounded-full object-cover border border-[#C9A84C]/40"
              />
              <div>
                <div className="font-heading text-lg tracking-widest uppercase text-[#F5F5F0]">
                  J.R <span className="text-[#C9A84C]">BarberStudio</span>
                </div>
                <div className="font-body text-xs text-[#F5F5F0]/40 tracking-wider">
                  Est. 2022
                </div>
              </div>
            </div>
            <p className="font-body text-[#F5F5F0]/50 text-sm leading-relaxed max-w-xs">
              Barbería de estudio premium en el corazón de Panamá. Donde la experiencia y el resultado son los protagonistas.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href={siteConfig.business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#C9A84C]/30 hover:border-[#C9A84C] flex items-center justify-center text-[#F5F5F0]/50 hover:text-[#C9A84C] transition-all"
              >
                <FiInstagram size={16} />
              </a>
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-[#C9A84C]/30 hover:border-[#C9A84C] flex items-center justify-center text-[#F5F5F0]/50 hover:text-[#C9A84C] transition-all"
              >
                <BsWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm tracking-widest uppercase text-[#C9A84C] mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Inicio', href: '#hero' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Nosotros', href: '#nosotros' },
                { label: 'Reseñas', href: '#resenas' },
                { label: 'Contacto', href: '#contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-[#F5F5F0]/50 hover:text-[#C9A84C] transition-colors tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm tracking-widest uppercase text-[#C9A84C] mb-6">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <FiMapPin className="text-[#C9A84C] flex-shrink-0 mt-0.5" size={15} />
                <span className="font-body text-sm text-[#F5F5F0]/60 leading-relaxed">
                  Plaza Global Bank<br />
                  Panamá, Provincia de Panamá
                </span>
              </li>
              <li className="flex gap-3">
                <FiPhone className="text-[#C9A84C] flex-shrink-0 mt-0.5" size={15} />
                <a
                  href={`tel:+507${siteConfig.business.phone.replace(/-/g, '')}`}
                  className="font-body text-sm text-[#F5F5F0]/60 hover:text-[#C9A84C] transition-colors"
                >
                  {siteConfig.business.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C9A84C]/10 hover:bg-[#C9A84C] border border-[#C9A84C]/30 hover:border-[#C9A84C] text-[#C9A84C] hover:text-[#0D0D0D] font-body text-xs tracking-widest uppercase px-4 py-2.5 transition-all duration-200 mt-2"
                >
                  <BsWhatsapp size={13} />
                  Reservar Cita
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C9A84C]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-[#F5F5F0]/30 text-xs tracking-wide text-center md:text-left">
            © {currentYear} J.R BarberStudio. Todos los derechos reservados.
          </p>
          <p className="font-body text-[#F5F5F0]/30 text-xs tracking-wide text-center md:text-right">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
