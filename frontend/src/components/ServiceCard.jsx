import { Wallet, CalendarClock, ShieldCheck, Layers } from 'lucide-react'

const icons = { personal: Wallet, payday: CalendarClock, secured: ShieldCheck, installment: Layers }
const css = `.service svg { color:var(--primary); margin-bottom:12px; }`

export default function ServiceCard({ id, title, text }) {
  const Icon = icons[id]
  return (
    <article className="card service">
      <style>{css}</style>
      <Icon size={32} />
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}
