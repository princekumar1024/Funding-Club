import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'

const css = `.step b { display:grid; place-items:center; width:40px; height:40px; margin-bottom:12px; border-radius:50%; background:var(--primary); color:#fff; }`

export default function HowItWorks() {
  const { lang } = useLanguage()
  const s = sections[lang]
  return (
    <section id="how" className="sec">
      <style>{css}</style>
      <h2>{s.how}</h2>
      <ol className="grid" style={{ listStyle: 'none', padding: 0 }}>
        {s.steps.map((step, i) => <li key={step} className="card step"><b>{i + 1}</b><h3>{step}</h3></li>)}
      </ol>
    </section>
  )
}
