import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

const css = `.top-btn { position:fixed; right:20px; bottom:20px; width:44px; height:44px; border:0; border-radius:50%; background:var(--primary); color:#fff; cursor:pointer; display:grid; place-items:center; }`

export default function ScrollToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null
  return (
    <>
      <style>{css}</style>
      <button className="top-btn" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /></button>
    </>
  )
}
