import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ShieldCheck, Hammer, MapPin, Star, ArrowRight } from 'lucide-react'
import logo from './assets/logo.png'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

function FenceLogo({ size = 'h-14 w-14' }) {
  return <img src={logo} alt="JMR logo" className={`${size} object-contain`} loading="lazy" />
}

function PasswordGate({ children }) {
  const [ok, setOk] = useState(localStorage.getItem('jmr-demo-auth') === 'ok')
  const [value, setValue] = useState('')
  const [err, setErr] = useState('')

  if (ok) return children

  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-black/70 p-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-md rounded-2xl border border-brand-line bg-white p-6 shadow-warm">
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
          <input className="w-full rounded-xl border border-brand-line bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-brand-accent" type="password" placeholder="Password" value={value} onChange={(e) => setValue(e.target.value)} />
          <button className="w-full rounded-xl bg-brand-dark px-4 py-3 font-semibold text-white transition hover:scale-[1.02] hover:bg-black">Enter Demo</button>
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
    <header className={`sticky top-0 z-50 border-b border-white/80 transition ${scrolled ? 'bg-brand-dark/95 shadow-md backdrop-blur' : 'bg-brand-dark/95'}`}>
      <div className="mx-auto flex w-[92%] max-w-6xl items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <FenceLogo size="h-12 w-12" />
          <div>
            <p className="font-heading text-lg leading-none text-white">JMR Fencing</p>
            <p className="text-xs text-blue-100">Harlingen • Rio Grande Valley</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-brand-light' : 'text-blue-100 hover:text-white'}`}>
              {label}
            </NavLink>
          ))}
          <a href="tel:+19560000000" className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-sm font-bold text-brand-dark transition hover:scale-105 hover:brightness-110"><Phone size={16} />Call Now</a>
        </nav>

        <button className="text-white md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/20 bg-brand-deep md:hidden">
            <div className="mx-auto flex w-[92%] max-w-6xl flex-col gap-3 py-4 text-blue-100">
              {links.map(([to, label]) => (
                <NavLink key={to} to={to} onClick={() => setOpen(false)} className="font-semibold">
                  {label}
                </NavLink>
              ))}
              <a href="tel:+19560000000" className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-sm font-bold text-brand-dark"><Phone size={16} />Call Now</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

const Section = ({ title, children, id, tint = false }) => (
  <motion.section id={id} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.55 }} className={`py-16 ${tint ? 'bg-brand-soft' : ''}`}>
    <div className="mx-auto w-[92%] max-w-6xl">
      {title && <h2 className="font-heading text-3xl md:text-4xl">{title}</h2>}
      {children}
    </div>
  </motion.section>
)

function HeroBlock() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand-deep to-[#16345e] py-20 md:py-28">
      <motion.div
        aria-hidden
        className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-brand-light/20 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"
        animate={{ x: [0, -45, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative mx-auto flex w-[92%] max-w-6xl flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <FenceLogo size="h-28 w-36 md:h-36 md:w-52" />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 font-heading text-4xl text-white md:text-6xl">JMR Fencing</motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-3 max-w-2xl text-blue-100">Fence Builds & Repairs for Homeowners in Harlingen and the Rio Grande Valley.</motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#quote" className="rounded-full bg-brand-light px-6 py-3 font-bold text-brand-dark transition hover:scale-105 hover:brightness-110">Get a Free Quote</a>
          <a href="tel:+19560000000" className="rounded-full border-2 border-blue-200 px-6 py-3 font-bold text-white transition hover:scale-105 hover:bg-white hover:text-brand-dark">Call Now</a>
        </motion.div>
      </div>
    </section>
  )
}

function QuoteSection() {
  return (
    <Section id="quote" title="Get Your Free Quote" tint>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-brand-muted">Tell us about your project and we’ll follow up with a quick estimate.</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>• New fence builds</li>
            <li>• Fence repairs</li>
            <li>• Gate installations</li>
          </ul>
        </div>
        <form className="rounded-2xl border border-brand-line bg-white p-6 shadow-sm">
          <div className="space-y-3">
            <input className="w-full rounded-xl border border-brand-line px-4 py-3" placeholder="Name" />
            <input className="w-full rounded-xl border border-brand-line px-4 py-3" placeholder="Phone Number" />
            <select className="w-full rounded-xl border border-brand-line px-4 py-3"><option>Fence Build</option><option>Fence Repair</option><option>Gate Installation</option></select>
            <textarea className="w-full rounded-xl border border-brand-line px-4 py-3" rows="4" placeholder="Tell us about your project" />
            <button className="w-full rounded-xl bg-brand-dark px-4 py-3 font-bold text-white transition hover:bg-black">Submit Estimate Request</button>
          </div>
        </form>
      </div>
    </Section>
  )
}

function HomePage() {
  const serviceCards = [
    ['Fence Builds', 'Custom wood fence construction designed for privacy, security, and curb appeal.', Hammer],
    ['Fence Repairs', 'Fast repairs for leaning posts, broken panels, and storm damage.', ShieldCheck],
    ['Gate Solutions', 'Walk-through and driveway gates built to match your fence style.', ArrowRight],
  ]

  return (
    <>
      <HeroBlock />
      <QuoteSection />

      <Section title="What We Offer">
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {serviceCards.map(([title, desc, Icon], i) => (
            <motion.article key={title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }} className="rounded-2xl border border-brand-line bg-white p-6 shadow-sm hover:shadow-xl">
              <Icon className="text-brand-accent" />
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-brand-muted">{desc}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section title="Trusted by Valley Homeowners" tint>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {["'Quick quote, no hassle, and the fence came out perfect.'", "'They repaired storm damage fast and matched everything cleanly.'", "'Professional team, fair pricing, and great communication.'"].map((t, i) => (
            <motion.blockquote key={i} whileHover={{ y: -4 }} className="rounded-2xl border border-brand-line bg-white p-6 shadow-sm">
              <Star className="mb-3 text-brand-accent" size={18} />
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
      <p className="mt-4 max-w-3xl text-brand-muted">JMR Fencing focuses on practical, durable results for homeowners who want clean installation, good communication, and long-term value.</p>
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {items.map((item, i) => (
          <motion.div key={item} variants={fadeUp} initial="hidden" whileInView="show" transition={{ delay: i * 0.06 }} className="rounded-xl border border-brand-line bg-white p-4 font-medium">{item}</motion.div>
        ))}
      </div>
    </Section>
  )
}

function GalleryPage() {
  const shots = ['Backyard Privacy Build', 'Ranch Style Fence Line', 'Custom Gate Install', 'Fence Repair & Reset', 'Corner Lot Upgrade', 'Post Replacement Project']
  return (
    <Section title="Project Gallery">
      <p className="mt-4 text-brand-muted">Portfolio placeholders for demo. Real project photos can be plugged in for final version.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((s) => (
          <motion.div key={s} whileHover={{ scale: 1.02 }} className="group relative overflow-hidden rounded-2xl border border-brand-line bg-gradient-to-br from-white to-brand-soft p-8 min-h-36">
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
    <Section title="Contact JMR Fencing" tint>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-brand-line bg-white p-6">
          <h3 className="text-xl font-bold">Call or Message</h3>
          <p className="mt-3 text-brand-muted">Based in Harlingen, serving homeowners throughout the Rio Grande Valley.</p>
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex items-center gap-2"><Phone size={16} className="text-brand-accent" /> +1 (956) 000-0000</p>
            <p className="flex items-center gap-2"><MapPin size={16} className="text-brand-accent" /> Harlingen, Texas</p>
            <p>Facebook: <a className="font-semibold text-brand-accent underline" href="https://www.facebook.com/search/top?q=JMR%20fencing" target="_blank" rel="noreferrer">JMR fencing</a></p>
          </div>
        </div>
        <form className="rounded-2xl border border-brand-line bg-white p-6">
          <h3 className="text-xl font-bold">Send a Project Request</h3>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-xl border border-brand-line px-4 py-3" placeholder="Full Name" />
            <input className="w-full rounded-xl border border-brand-line px-4 py-3" placeholder="Phone" />
            <textarea className="w-full rounded-xl border border-brand-line px-4 py-3" rows="5" placeholder="Project details" />
            <button className="w-full rounded-xl bg-brand-dark px-4 py-3 font-bold text-white transition hover:bg-black">Request Callback</button>
          </div>
        </form>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-brand-line bg-white py-10">
      <div className="mx-auto flex w-[92%] max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <FenceLogo size="h-12 w-12" />
          <div>
            <p className="font-heading text-lg">JMR Fencing</p>
            <p className="text-sm text-brand-muted">Fence Builds & Repairs • Harlingen, TX</p>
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
    <div className="bg-white">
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
