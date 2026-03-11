import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import siteConfig from '../siteConfig'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-[#C9A84C]/15 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
      >
        <span className="font-heading text-base tracking-wide uppercase text-[#F5F5F0] group-hover:text-[#C9A84C] transition-colors">
          {item.question}
        </span>
        <span className="flex-shrink-0 w-8 h-8 border border-[#C9A84C]/30 group-hover:border-[#C9A84C] flex items-center justify-center text-[#C9A84C] transition-all duration-200">
          {open ? <FiMinus size={14} /> : <FiPlus size={14} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="font-body text-[#F5F5F0]/65 text-sm leading-relaxed pb-6 pr-12">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 bg-[#0D0D0D]">
      <div className="max-w-3xl mx-auto px-6">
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
              Preguntas Frecuentes
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-[#F5F5F0] tracking-wide uppercase">
            ¿Tienes <span className="text-[#C9A84C]">Dudas?</span>
          </h2>
        </motion.div>

        {/* FAQ items */}
        <div className="border-t border-[#C9A84C]/15">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
