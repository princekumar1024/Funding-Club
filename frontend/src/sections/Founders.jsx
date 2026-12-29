import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'
import { founders } from '../data/founders'
import FounderCard from '../components/FounderCard'

export default function Founders() {
  const { lang } = useLanguage()
  const s = sections[lang]
  return (
    <section id="founders" className="sec">
      <h2>{s.founders}</h2>
      <div className="grid">
        {founders.map((item) => <FounderCard key={item.id} {...item} {...item[lang]} />)}
      </div>
    </section>
  )
}
