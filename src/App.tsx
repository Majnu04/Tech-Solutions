import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import SEO from './components/SEO'
import { organizationSchema, professionalServiceSchema, webSiteSchema, creativeWorkSchema, viptCreativeWorkSchema } from './utils/schemas'
import Header from './components/Header'
import Hero from './components/Hero'
import { PersonalizationProvider } from './context/PersonalizationContext'

const About = lazy(() => import('./components/About'))
const Stats = lazy(() => import('./components/Stats'))
const Showcase = lazy(() => import('./components/Showcase'))
const Contact = lazy(() => import('./components/Contact'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Footer = lazy(() => import('./components/Footer'))
const ServiceSelector = lazy(() => import('./components/ServiceSelector'))
const ConversationalAssistant = lazy(() => import('./components/ConversationalAssistant'))
const SmartCTA = lazy(() => import('./components/SmartCTA'))
const WhyElite = lazy(() => import('./components/WhyElite'))
const Internship = lazy(() => import('./components/Internship'))
const AllProjectsPage = lazy(() => import('./pages/AllProjectsPage'))
const InternshipsPage = lazy(() => import('./pages/InternshipsPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    let attempts = 0
    let timer: number | undefined

    const tryScroll = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (attempts < 40) {
        attempts += 1
        timer = window.setTimeout(tryScroll, 50)
      }
    }

    tryScroll()
    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}

function HomePage() {
  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, professionalServiceSchema, webSiteSchema, creativeWorkSchema, viptCreativeWorkSchema]
  }

  return (
    <>
      <SEO
        title="Elite Digital Solutions | Web Development & Digital Solutions"
        description="Elite Digital Solutions creates high-performance business websites, custom web applications, and UI/UX design. We deliver web development, software development, and AI automation to help your business grow."
        keywords="web development, software development, digital solutions, UI/UX design, custom web applications, business websites, AI automation, elite digital solutions, visakhapatnam, india"
        canonical="https://elitedigitalsolutions.co.in/"
        schema={combinedSchema}
      />

      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        <Header />
        <main>
          <Hero />
          <Suspense fallback={<div className="section-container py-10" aria-hidden="true" />}>
            <About />
            <ServiceSelector />
            <WhyElite />
            <Internship />
            <Stats />
            <Showcase />
            <Testimonials />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
          <ConversationalAssistant />
          <SmartCTA />
        </Suspense>
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/message/REJQPX2ODRQZE1"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-full shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 group border-2 border-green-400/20"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-8 h-8 text-white group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}

function App() {
  return (
    <PersonalizationProvider>
      <SEO
        title="Elite Digital Solutions | Web Development & Digital Solutions"
        description="Elite Digital Solutions creates high-performance business websites, custom web applications, and UI/UX design for growing companies."
      />

      <Router>
        <ScrollToHash />
        <Suspense fallback={<div className="min-h-screen bg-black" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/all-projects" element={<AllProjectsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/internships" element={<InternshipsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </Suspense>
      </Router>
    </PersonalizationProvider>
  )
}

export default App
