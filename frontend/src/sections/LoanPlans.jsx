import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'
import { plans } from '../data/plans'
import LoanPlanCard from '../components/LoanPlanCard'

export default function LoanPlans() {
  const { lang } = useLanguage()
  const s = sections[lang]
  return (
    <section id="plans" className="sec">
      <h2>{s.plans}</h2>
      <div className="grid">
        {plans.map((item) => <LoanPlanCard key={item.id} {...item} {...item[lang]} action={s.ask} />)}
      </div>
    </section>
  )
}
