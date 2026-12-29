import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Hero from './sections/Hero'
import About from './sections/About'
import Founders from './sections/Founders'
import Services from './sections/Services'
import LoanPlans from './sections/LoanPlans'
import HowItWorks from './sections/HowItWorks'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'

// sab sections ki common CSS
const css = `
.sec { max-width:1152px; margin:auto; padding:64px 20px; }
.sec h2 { font-size:32px; margin-bottom:28px; }
.grid { display:grid; gap:20px; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); }
.card { background:var(--card); border:1px solid var(--line); border-radius:16px; padding:24px; }
.card h3 { font-size:20px; margin-bottom:8px; }
.card p, .muted { color:var(--muted); }
.sec h2::after { content:''; display:block; width:64px; height:5px; margin-top:8px; border-radius:9px; background:linear-gradient(90deg,#2563EB,#7C3AED); }
main > section:nth-of-type(odd):not(#home) { background:rgba(37,99,235,.07); box-shadow:0 0 0 100vmax rgba(37,99,235,.07); clip-path:inset(0 -100vmax); }
.card { transition:transform .3s, box-shadow .3s, border-color .3s; }
.card:not(form):hover { transform:translateY(-8px); border-color:#2563EB; box-shadow:0 18px 36px rgba(37,99,235,.22); }
.card svg { transition:transform .3s; }
.card:hover svg { transform:scale(1.15) rotate(-6deg); }
@media (prefers-reduced-motion:reduce) { .card, .card svg { transition:none; } }
`

export default function App() {
  return (
    <>
      <style>{css}</style>
      <Navbar />
      <main>
        <Hero /><About /><Founders /><Services /><LoanPlans /><HowItWorks /><FAQ /><Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
