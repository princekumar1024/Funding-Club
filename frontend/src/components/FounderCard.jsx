import { useState } from 'react'

const css = `
.founder { text-align:center; }
.founder .avatar { display:grid; place-items:center; width:180px; height:180px; margin:0 auto 16px; border-radius:50%; background:linear-gradient(135deg,#2563EB,#7C3AED); color:#fff; font-size:56px; font-weight:800; }
.founder img { width:180px; height:180px; object-fit:cover; object-position:top; border-radius:50%; margin-bottom:16px; }
`
export default function FounderCard({ photo, name, bio }) {
  const [broken, setBroken] = useState(false)
  return (
    <article className="card founder">
      <style>{css}</style>
      {broken
        ? <div className="avatar" aria-hidden="true">₹</div>
        : <img src={photo} alt={name} onError={() => setBroken(true)} />}
      <h3>{name}</h3>
      <p>{bio}</p>
    </article>
  )
}
