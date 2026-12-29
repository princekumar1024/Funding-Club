import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'

const css = `.about p { max-width:680px; font-size:20px; }`

export default function About() {
  const { lang } = useLanguage()
  const s = sections[lang]
  return (
    <section id="about" className="sec about">
      <style>{css}</style>
      <h2>{s.about}</h2>
      <p className="muted">{s.aboutText}</p>
    </section>
  )
}
