import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'
import { services } from '../data/services'
import ServiceCard from '../components/ServiceCard'

export default function Services() {
  const { lang } = useLanguage()
  const s = sections[lang]
  return (
    <section id="services" className="sec">
      <h2>{s.services}</h2>
      <div className="grid">
        {services.map((item) => <ServiceCard key={item.id} {...item} {...item[lang]} />)}
      </div>
    </section>
  )
}
