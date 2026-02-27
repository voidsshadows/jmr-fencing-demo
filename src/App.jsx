import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ShieldCheck, Hammer, MapPin, Star, ArrowRight } from 'lucide-react'
import logo from './assets/logo.png'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

function PasswordGate({ children }) {
  const [ok, setOk] = useState(localStorage.getItem('jmr-demo-auth') === 'ok')
  const [value, setValue] = useState('')
  const [err, setErr] = useState('')

  if (ok) return children

  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-black/70 p-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-md rounded-2xl border border-brand-gold/50 bg-brand-cream p-6 shadow-warm">
        <h2 className="font-heading text-2xl">Protected Demo</h2>
        <p className="mt-2 text-sm">Enter password to view JMR Fencing demo.</p>
        <form
          className="mt-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (value === 'Fence') {
              localStorage.setItem('jmr-demo-auth', 'ok')
              setOk(true)
            } else setErr('Wrong password.')
          }}
        >
          <input className="w-full rounded-xl border border-brand-wood/40 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-brand-gold" type="password" placeholder="Password" value={value} onChange={(e) => setValue(e.target.value)} />
          <button className="w-full rounded-xl bg-brand-dark px-4 py-3 font-semibold text-brand-cream transition hover:scale-[1.02] hover:bg-black">Enter Demo</button>
          <p className="h-5 text-sm text-red-700">{err}</p>
        </form>
      </motion.div>
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['/', 'Home'],
    ['/services', 'Services'],
    ['/gallery', 'Gallery'],
    ['/contact', 'Contact'],
  ]

  return (
    <header className={`sticky top-0 z-50 transition ${scrolled ? 'bg-brand-cream/95 shadow-md backdrop-blur' : 'bg-brand-cream/90'}`}>
      <div className="mx-auto flex w-[92%] max-w-6xl items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="JMR Fencing logo" className="h-12 w-12 rounded-md border border-brand-gold/40" loading="lazy" />
          <div>
            <p className="font-heading text-lg leading-none">JMR Fencing</p>
            <p className="text-xs text-brand-dark/80">Harlingen • Rio Grande Valley</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-brand-wood' : 'hover:text-brand-wood'}`}>
              {label}
            </NavLink>
          ))}
          <a href="tel:+19560000000" className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-4 py-2 text-sm font-bold text-brand-cream transition hover:scale-105 hover:bg-black"><Phone size={16} />Call Now</a>
        </nav>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-brand-gold/20 bg-brand-cream md:hidden">
            <div className="mx-auto flex w-[92%] max-w-6xl flex-col gap-3 py-4">
              {links.map(([to, label]) => (
                <NavLink key={to} to={to} onClick={() => setOpen(false)} className="font-semibold">
                  {label}
                </NavLink>
              ))}
              <a href="tel:+19560000000" className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-dark px-4 py-2 text-sm font-bold text-brand-cream"><Phone size={16} />Call Now</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

const Section = ({ title, children, id }) => (
  <motion.section id={id} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.55 }} className="py-16">
    <div className="mx-auto w-[92%] max-w-6xl">
      {title && <h2 className="font-heading text-3xl md:text-4xl">{title}</h2>}
      {children}
    </div>
  </motion.section>
)

function HomePage() {
  const serviceCards = [
    ['Fence Builds', 'Custom wood fence construction designed for privacy, security, and curb appeal.', Hammer],
    ['Fence Repairs', 'Fast repairs for leaning posts, broken panels, and storm damage.', ShieldCheck],
    ['Gate Solutions', 'Walk-through and driveway gates built to match your fence style.', ArrowRight],
  ]

  return (
    <>
      <section className="relative overflow-hidden bg-brand-cream bg-hero-glow">
        <div className="mx-auto grid w-[92%] max-w-6xl gap-8 py-20 md:grid-cols-[1.2fr_.8fr] md:py-24">
          <div>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="font-semibold uppercase tracking-[0.18em] text-brand-wood">Built for South Texas Homes</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="mt-4 font-heading text-4xl leading-tight md:text-6xl">Rustic Fence Craftsmanship That Actually Lasts.</motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-5 max-w-2xl text-base text-brand-dark/90 md:text-lg">JMR Fencing helps homeowners in Harlingen and across the Rio Grande Valley with dependable fence builds and repairs. Straightforward pricing. Clean work. No runaround.</motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }} className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+19560000000" className="rounded-full bg-brand-dark px-6 py-3 font-bold text-brand-cream transition hover:scale-105 hover:bg-black">Call Now</a>
              <a href="#quote" className="rounded-full border-2 border-brand-dark px-6 py-3 font-bold transition hover:scale-105 hover:bg-brand-dark hover:text-brand-cream">Get Free Estimate</a>
            </motion.div>
          </div>

          <motion.div id="quote" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="rounded-3xl border border-brand-gold/45 bg-white/90 p-6 shadow-warm">
            <h2 className="font-heading text-2xl">Request a Quote</h2>
            <form className="mt-4 space-y-3">
              <input className="w-full rounded-xl border border-brand-gold/40 px-4 py-3" placeholder="Name" />
              <input className="w-full rounded-xl border border-brand-gold/40 px-4 py-3" placeholder="Phone Number" />
              <select className="w-full rounded-xl border border-brand-gold/40 px-4 py-3"><option>Fence Build</option><option>Fence Repair</option><option>Gate Installation</option></select>
              <textarea className="w-full rounded-xl border border-brand-gold/40 px-4 py-3" rows="4" placeholder="Tell us about your project" />
              <button className="w-full rounded-xl bg-brand-wood px-4 py-3 font-bold text-white transition hover:scale-[1.01] hover:bg-brand-dark">Submit Estimate Request</button>
            </form>
            <p className="mt-2 text-xs text-brand-dark/70">Demo form. Not connected to backend.</p>
          </motion.div>
        </div>
      </section>

      <Section title="What We Offer">
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {serviceCards.map(([title, desc, Icon], i) => (
            <motion.article key={title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }} className="rounded-2xl border border-brand-gold/30 bg-white p-6 shadow-sm hover:shadow-xl">
              <Icon className="text-brand-wood" />
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-brand-dark/80">{desc}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section title="Trusted by Valley Homeowners">
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {["'Quick quote, no hassle, and the fence came out perfect.'", "'They repaired storm damage fast and matched everything cleanly.'", "'Professional team, fair pricing, and great communication.'"].map((t, i) => (
            <motion.blockquote key={i} whileHover={{ y: -4 }} className="rounded-2xl border border-brand-gold/30 bg-white p-6 shadow-sm">
              <Star className="mb-3 text-brand-gold" size={18} />
              <p className="text-sm">{t}</p>
            </motion.blockquote>
          ))}
        </div>
      </Section>
    </>
  )
}

function ServicesPage() {
  const items = [
    'Wood Privacy Fences',
    'Fence Rebuilds & Full Replacements',
    'Fence Repairs (Posts, Panels, Storm Damage)',
    'Custom Gate Installation & Repair',
    'Stain / Finish Options',
    'Perimeter Fence Solutions for Residential Lots',
  ]
  return (
    <Section title="Fencing Services">
      <p className="mt-4 max-w-3xl text-brand-dark/85">JMR Fencing focuses on practical, durable results for homeowners who want clean installation, good communication, and long-term value.</p>
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {items.map((item, i) => (
          <motion.div key={item} variants={fadeUp} initial="hidden" whileInView="show" transition={{ delay: i * 0.06 }} className="rounded-xl border border-brand-gold/30 bg-white p-4 font-medium">{item}</motion.div>
        ))}
      </div>
    </Section>
  )
}

function GalleryPage() {
  const shots = ['Backyard Privacy Build', 'Ranch Style Fence Line', 'Custom Gate Install', 'Fence Repair & Reset', 'Corner Lot Upgrade', 'Post Replacement Project']
  return (
    <Section title="Project Gallery">
      <p className="mt-4 text-brand-dark/80">Portfolio placeholders for demo. Real project photos can be plugged in for final version.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((s, i) => (
          <motion.div key={s} whileHover={{ scale: 1.02 }} className="group relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-tan to-brand-cream p-8 min-h-36">
            <motion.div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
            <p className="relative z-10 font-semibold">{s}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function ContactPage() {
  return (
    <Section title="Contact JMR Fencing">
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-brand-gold/30 bg-white p-6">
          <h3 className="text-xl font-bold">Call or Message</h3>
          <p className="mt-3 text-brand-dark/80">Based in Harlingen, serving homeowners throughout the Rio Grande Valley.</p>
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex items-center gap-2"><Phone size={16} className="text-brand-wood" /> +1 (956) 000-0000</p>
            <p className="flex items-center gap-2"><MapPin size={16} className="text-brand-wood" /> Harlingen, Texas</p>
            <p>Facebook: <a className="font-semibold text-brand-wood underline" href="https://www.facebook.com/search/top?q=JMR%20fencing" target="_blank" rel="noreferrer">JMR fencing</a></p>
          </div>
        </div>
        <form className="rounded-2xl border border-brand-gold/30 bg-white p-6">
          <h3 className="text-xl font-bold">Send a Project Request</h3>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-xl border border-brand-gold/40 px-4 py-3" placeholder="Full Name" />
            <input className="w-full rounded-xl border border-brand-gold/40 px-4 py-3" placeholder="Phone" />
            <textarea className="w-full rounded-xl border border-brand-gold/40 px-4 py-3" rows="5" placeholder="Project details" />
            <button className="w-full rounded-xl bg-brand-dark px-4 py-3 font-bold text-brand-cream transition hover:bg-black">Request Callback</button>
          </div>
        </form>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-brand-gold/30 bg-brand-cream py-10">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="JMR Fencing logo" className="h-12 w-12 rounded-md border border-brand-gold/40" loading="lazy" />
          <div>
            <p className="font-heading text-lg">JMR Fencing</p>
            <p className="text-sm text-brand-dark/80">Fence Builds & Repairs • Harlingen, TX</p>
          </div>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} JMR Fencing. All rights reserved.</p>
      </div>
      <motion.a initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} className="fixed bottom-4 right-4 rounded-full border border-white/20 bg-brand-dark/90 px-3 py-2 text-xs text-white shadow-lg transition hover:-translate-y-0.5" href="https://webrgv.com" target="_blank" rel="noreferrer">Powered by WebRGV</motion.a>
    </footer>
  )
}

function AppShell() {
  const location = useLocation()
  useEffect(() => window.scrollTo(0, 0), [location.pathname])

  return (
    <div>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <PasswordGate>
      <AppShell />
    </PasswordGate>
  )
}
