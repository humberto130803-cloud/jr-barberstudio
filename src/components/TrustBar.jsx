import { motion } from 'framer-motion'
import { FiStar, FiInstagram, FiCalendar, FiCheck } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const icons = {
  star: FiStar,
  instagram: FiInstagram,
  calendar: FiCalendar,
  check: FiCheck,
}

export default function TrustBar() {
  return (
    <section className="bg-[#C9A84C] py-6 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#0D0D0D]/20">
          {siteConfig.trustBar.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center px-4"
              >
                <Icon className="text-[#0D0D0D]/60 mb-1" size={18} />
                <span className="font-heading text-3xl md:text-4xl font-bold text-[#0D0D0D] leading-none">
                  {item.value}
                </span>
                <span className="font-body text-xs tracking-wider uppercase text-[#0D0D0D]/70 mt-1">
                  {item.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
