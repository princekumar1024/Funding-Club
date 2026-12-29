import { Phone, MessageCircle, Mail } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { contact, navLinks } from '../data/translations'

const css = `
.foot { background:var(--card); border-top:1px solid var(--line); }
.foot-grid { max-width:1152px; margin:auto; padding:48px 20px; display:grid; gap:32px; }
.foot-brand { font-size:24px; font-weight:800; }
.foot p, .foot li a { color:var(--muted); }
.foot li a { display:flex; align-items:center; gap:8px; padding:4px 0; }
.foot li a:hover { color:var(--primary); }
.foot-links { display:grid; grid-template-columns:1fr 1fr; }
.foot .foot-copy { border-top:1px solid var(--line); padding:16px 20px; text-align:center; }
@media (min-width:640px) { .foot-grid { grid-template-columns:repeat(3,1fr); } }
`

export default function Footer() {
  const { t } = useLanguage()
  const items = [
    { Icon: Phone, label: t.footer.call, href: `tel:${contact.phone}` },
    { Icon: MessageCircle, label: 'WhatsApp', href: `https://wa.me/${contact.whatsapp}` },
    { Icon: Mail, label: 'Email', href: `mailto:${contact.email}` },
  ]

  return (
    <footer className="foot">
      <style>{css}</style>
      <div className="foot-grid">
        <div>
          <p className="foot-brand">{t.brand}</p>
          <p>{t.footer.about}</p>
        </div>
        <div>
          <h3>{t.footer.links}</h3>
          <ul className="foot-links">
            {navLinks.map((id) => (
              <li key={id}><a href={`#${id}`}>{t.nav[id]}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t.footer.contact}</h3>
          <ul>
            {items.map(({ Icon, label, href }) => (
              <li key={label}><a href={href}><Icon size={18} /> {label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="foot-copy">© {new Date().getFullYear()} Funding Club Varanasi. {t.footer.rights}</p>
    </footer>
  )
}