import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'

const css = `
.faq-item { border-bottom:1px solid var(--line); }
.faq-item button { width:100%; display:flex; justify-content:space-between; gap:12px; padding:18px 0; border:0; background:none; color:inherit; font:700 18px inherit; text-align:left; cursor:pointer; }
.faq-item p { padding-bottom:18px; }
`

export default function FAQ() {
  const { lang } = useLanguage()
  const s = sections[lang]
  const [open, setOpen] = useState(null)
  return (
    <section id="faq" className="sec">
      <style>{css}</style>
      <h2>{s.faq}</h2>
      {s.qa.map(([q, a], i) => (
        <div key={i} className="faq-item">
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{q}<ChevronDown /></button>
          {open === i && <motion.p className="muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{a}</motion.p>}
        </div>
      ))}
    </section>
  )
}
