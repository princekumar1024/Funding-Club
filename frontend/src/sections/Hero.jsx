import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Download } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { contact } from '../data/translations'

const css = `
.hero { max-width:1152px; margin:auto; padding:56px 20px; display:grid; gap:48px; align-items:center; }
.hero h1 { font-size:clamp(36px,6vw,60px); font-weight:800; line-height:1.25; background:linear-gradient(100deg,var(--ink) 30%,#2563EB,#7C3AED); -webkit-background-clip:text; background-clip:text; color:transparent; }
.hero-text { margin-top:20px; max-width:560px; font-size:18px; color:var(--muted); }
.hero-buttons { margin-top:32px; display:flex; flex-wrap:wrap; gap:12px; }
.hero-btn { display:flex; align-items:center; gap:8px; padding:12px 24px; border:2px solid #2563EB; border-radius:12px; font-weight:700; transition:.25s; }
.hero-btn-main { background:linear-gradient(135deg,#2563EB,#7C3AED); color:#fff; border-color:transparent; }
.hero-btn:hover { transform:translateY(-4px); box-shadow:0 12px 24px rgba(37,99,235,.35); }
.calc { background:var(--card); border-radius:24px; padding:28px; box-shadow:0 24px 60px rgba(37,99,235,.22); display:grid; gap:16px; }
.calc-tabs { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
.calc-tabs button { padding:10px; border:1px solid var(--line); border-radius:10px; background:none; color:inherit; font:700 15px inherit; cursor:pointer; transition:.25s; }
.calc-tabs button:hover { border-color:#2563EB; }
.calc-tabs button.on { background:#2563EB; color:#fff; }
.calc label { display:grid; gap:6px; font-weight:700; }
.calc input { width:100%; accent-color:#2563EB; }
.calc output { display:block; font-size:44px; font-weight:800; color:#2563EB; }
.calc small { color:var(--muted); }
@media (min-width:1024px) { .hero { grid-template-columns:1.2fr 1fr; padding:88px 20px; } }
`

const plans = { daily: { max: 100, start: 30 }, weekly: { max: 24, start: 8 }, monthly: { max: 12, start: 3 } }
const words = {
  hi: { title: 'किस्त का अंदाज़ा लगाएं', amount: 'रकम', count: 'किस्तें', each: 'हर किस्त (सिर्फ़ मूल रकम)', note: 'ब्याज और शुल्क इसमें शामिल नहीं हैं।' },
  en: { title: 'Estimate your installment', amount: 'Amount', count: 'Installments', each: 'Each installment (principal only)', note: 'Interest and charges are not included.' },
}

export default function Hero() {
  const { t, lang } = useLanguage()
  const w = words[lang]
  const [plan, setPlan] = useState('daily')
  const [amount, setAmount] = useState(10000)
  const [count, setCount] = useState(30)

  return (
    <section id="home" className="hero">
      <style>{css}</style>
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
        <h1>{t.hero.title}</h1>
        <p className="hero-text">{t.hero.text}</p>
        <div className="hero-buttons">
          <a className="hero-btn hero-btn-main" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={20} /> {t.hero.whatsapp}</a>
          <a className="hero-btn" href="/assets/documents/visiting-card.pdf" download><Download size={20} /> {t.hero.card}</a>
        </div>
      </motion.div>

      <div className="calc">
        <h2>{w.title}</h2>
        <div className="calc-tabs">
          {Object.keys(plans).map((id) => (
            <button key={id} className={plan === id ? 'on' : ''} aria-pressed={plan === id}
              onClick={() => { setPlan(id); setCount(plans[id].start) }}>{t.plans[id]}</button>
          ))}
        </div>
        <label>{w.amount}: ₹{amount.toLocaleString('en-IN')}
          <input type="range" min="1000" max="50000" step="1000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </label>
        <label>{w.count}: {count}
          <input type="range" min="1" max={plans[plan].max} value={count} onChange={(e) => setCount(Number(e.target.value))} />
        </label>
        <div>{w.each}<output>₹{Math.ceil(amount / count).toLocaleString('en-IN')}</output></div>
        <small>{w.note}</small>
      </div>
    </section>
  )
}
