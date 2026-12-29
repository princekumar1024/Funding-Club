import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { sections } from '../data/sections'
import { services } from '../data/services'
import { contact } from '../data/translations'

const css = `
.form { display:grid; gap:14px; max-width:520px; }
.form label { display:grid; gap:4px; font-weight:700; }
.form input, .form select { padding:12px; border:1px solid var(--line); border-radius:10px; background:var(--bg); color:var(--ink); font:400 16px inherit; }
.form small { color:#ef4444; }
.form button { padding:14px; border:0; border-radius:10px; background:var(--primary); color:#fff; font:700 16px inherit; cursor:pointer; }
`

export default function Contact() {
  const { lang } = useLanguage()
  const s = sections[lang]
  const [data, setData] = useState({ name: '', phone: '', amount: '', type: 'personal' })
  const [errors, setErrors] = useState({})
  const change = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!data.name.trim()) err.name = s.errName
    if (!/^[6-9]\d{9}$/.test(data.phone)) err.phone = s.errPhone
    if (!(Number(data.amount) > 0)) err.amount = s.errAmount
    setErrors(err)
    if (Object.keys(err).length) return

    // Backend aane par yahan API call lagegi
    const loan = services.find((x) => x.id === data.type)[lang].title
    const msg = `${s.name}: ${data.name}\n${s.phone}: ${data.phone}\n${s.amount}: ${data.amount}\n${s.type}: ${loan}`
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="sec">
      <style>{css}</style>
      <h2>{s.contact}</h2>
      <form className="form card" onSubmit={submit} noValidate>
        {['name', 'phone', 'amount'].map((key) => (
          <label key={key}>
            {s[key]}
            <input name={key} value={data[key]} onChange={change} inputMode={key === 'name' ? 'text' : 'numeric'} />
            {errors[key] && <small role="alert">{errors[key]}</small>}
          </label>
        ))}
        <label>
          {s.type}
          <select name="type" value={data.type} onChange={change}>
            {services.map((x) => <option key={x.id} value={x.id}>{x[lang].title}</option>)}
          </select>
        </label>
        <button>{s.send}</button>
      </form>
    </section>
  )
}
