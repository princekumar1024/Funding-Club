const css = `
.plan { border-top:5px solid var(--primary); }
.plan a { display:inline-block; margin-top:16px; color:var(--primary); font-weight:700; }
`
export default function LoanPlanCard({ title, text, action }) {
  return (
    <article className="card plan">
      <style>{css}</style>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href="#contact">{action}</a>
    </article>
  )
}
