import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun, Languages } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { navLinks } from '../data/translations'

// Global colors aur reset yahin hain, taaki sab files inhe use karein
const css = `
:root { --bg:#F8FAFC; --card:#FFFFFF; --ink:#102A43; --muted:#64748B; --primary:#2563EB; --line:rgba(16,42,67,.12); }
.dark { --bg:#0F172A; --card:#1E293B; --ink:#F8FAFC; --muted:#CBD5E1; --line:rgba(248,250,252,.14); color-scheme:dark; }
*, *::before, *::after { box-sizing:border-box; }
html { scroll-behavior:smooth; scroll-padding-top:72px; }
body { margin:0; background:var(--bg); color:var(--ink); font-family:'Mukta','Nirmala UI',sans-serif; line-height:1.5; }
h1, h2, h3, p, ul { margin:0; padding:0; }
ul { list-style:none; }
a { color:inherit; text-decoration:none; }
a:focus-visible, button:focus-visible { outline:3px solid var(--primary); outline-offset:3px; }

.nav { position:sticky; top:0; z-index:50; background:var(--card); border-bottom:1px solid var(--line); }
.nav-row { max-width:1152px; margin:auto; height:72px; padding:0 20px; display:flex; align-items:center; justify-content:space-between; }
.nav-brand { font-size:24px; font-weight:800; }
.nav-links { display:none; gap:28px; }
.nav-links a, .nav-mobile a { color:var(--muted); font-weight:500; }
.nav-links a:hover, .nav-mobile a:hover { color:var(--primary); }
.nav-actions { display:flex; gap:4px; }
.nav-btn { display:flex; align-items:center; gap:4px; height:40px; padding:0 10px; border:0; border-radius:8px; background:none; color:inherit; font:700 15px inherit; cursor:pointer; }
.nav-btn:hover { background:rgba(37,99,235,.12); }
.nav-mobile { display:flex; flex-direction:column; gap:12px; padding:8px 20px 20px; }
.nav { backdrop-filter:blur(12px); background:color-mix(in srgb, var(--card) 85%, transparent); }
.nav-brand { display:flex; align-items:center; gap:10px; white-space:nowrap; }
.nav-brand svg { transition:transform .3s; }
.nav-brand:hover svg { transform:rotate(-8deg) scale(1.1); }
.nav-links a, .nav-mobile a { padding:6px 14px; border-radius:99px; transition:.25s; }
.nav-links { gap:4px; }
.nav-links a:hover, .nav-mobile a:hover { background:rgba(37,99,235,.12); }
.nav a.active { background:linear-gradient(135deg,#2563EB,#7C3AED); color:#fff; }
.nav-progress { height:3px; background:linear-gradient(90deg,#2563EB,#7C3AED,#06B6D4); }
@media (min-width:1024px) {
  .nav-links { display:flex; }
  .nav-menu, .nav-mobile { display:none; }
}
`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang, t } = useLanguage()

  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)

  // scroll ke hisaab se current section aur progress bar
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
      let current = ''
      navLinks.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      })
      if (max > 0 && window.scrollY >= max - 4) current = 'contact'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = navLinks.map((id) => (
    <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{t.nav[id]}</a>
  ))

  return (
    <header className="nav">
      <style>{css}</style>
      <nav className="nav-row">
        <a href="#home" className="nav-brand">
          <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
            <defs><linearGradient id="lg" x2="1" y2="1"><stop stopColor="#2563EB" /><stop offset="1" stopColor="#7C3AED" /></linearGradient></defs>
            <rect width="40" height="40" rx="12" fill="url(#lg)" />
            <text x="20" y="28" textAnchor="middle" fontSize="23" fontWeight="800" fill="#fff">₹</text>
          </svg>
          {t.brand}
        </a>
        <div className="nav-links">{links}</div>
        <div className="nav-actions">
          <button className="nav-btn" onClick={toggleLang} aria-label="Change language">
            <Languages size={20} /> {lang === 'hi' ? 'EN' : 'हिं'}
          </button>
          <button className="nav-btn" onClick={toggleTheme} aria-label="Change theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="nav-btn nav-menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && <div className="nav-mobile">{links}</div>}
      <div className="nav-progress" style={{ width: `${progress}%` }} />
    </header>
  )
}
