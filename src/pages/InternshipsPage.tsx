import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa'
import SEO from '../components/SEO'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Internship from '../components/Internship'
import { internshipSchema } from '../utils/schemas'

const CAREER_HUB_URL = 'https://www.elitecareerhub.in'

const learningAreas = [
  'Full Stack Web Development',
  'Frontend Development',
  'Backend Development',
  'Python Programming',
  'Java Programming',
  'Artificial Intelligence (AI)',
  'Machine Learning (ML)',
  'Data Science & Analytics',
  'Cloud Computing (Microsoft Azure)',
  'DevOps & CI/CD',
  'Database Management',
  'Software Testing & Automation',
  'UI/UX Design',
  'Cybersecurity',
]

const applicationSteps = [
  {
    title: 'Open Elite CareerHub',
    description:
      'Use the Apply for Internship button to open our dedicated student learning platform in a new tab.',
  },
  {
    title: 'Complete the existing application form',
    description:
      'Review the internship opportunity on Elite CareerHub and submit your details through the existing application form.',
  },
  {
    title: 'Await programme communication',
    description:
      'Applications are considered under the proposed intake, subject to selection and available mentoring capacity.',
  },
]

const InternshipsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SEO
        title="Internship Opportunities | Elite Digital Solutions"
        description="Explore online, unpaid technical internship opportunities at Elite Digital Solutions. Gain practical experience through technical training, assignments and guided project work."
        keywords="internship opportunities, online internship, technical internship, unpaid internship, elite careerhub, elite digital solutions internship"
        canonical="https://elitedigitalsolutions.co.in/internships"
        schema={internshipSchema}
      />

      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        <Header />

        <main className="pt-28 sm:pt-32">
          <section className="section-container pb-0">
            <div className="mx-auto max-w-4xl">
              <Link
                to="/"
                className="mb-8 inline-flex items-center gap-2 text-sm text-primary-400 transition-colors hover:text-primary-300"
              >
                <FaArrowLeft className="text-xs" aria-hidden="true" />
                Back to Home
              </Link>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <span className="section-badge">Internship Programme</span>
                <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight">
                  Internship Opportunities at{' '}
                  <span className="gradient-text">Elite Digital Solutions</span>
                </h1>
                <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[#9CA3AF]">
                  Build practical technical skills through structured learning, hands-on assignments
                  and real-world project experience. Explore internship opportunities with Elite
                  Digital Solutions through our dedicated student learning platform, Elite CareerHub.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm">
                  <span className="rounded-full border border-[#1E293B] bg-[#0B1220] px-4 py-2 text-gray-300">
                    Duration: 3 Months
                  </span>
                  <span className="rounded-full border border-[#1E293B] bg-[#0B1220] px-4 py-2 text-gray-300">
                    Mode: Online
                  </span>
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 font-semibold text-amber-200">
                    Type: Unpaid
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          <Internship showHeading={false} showDetailsLink={false} />

          <section className="section-container pt-0 pb-8">
            <div className="card mx-auto max-w-4xl p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Technical Learning Areas
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
                Internships focus on structured technical training, guided assignments and real project
                experience across core software engineering and technology domains on Elite CareerHub:
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {learningAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-gray-200"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section-container pt-0">
            <div className="card mx-auto max-w-4xl p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                How to Apply
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
                All applications are handled through Elite CareerHub. There is no application form on
                this website.
              </p>

              <ol className="mt-6 space-y-4">
                {applicationSteps.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-4">
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 text-sm font-bold text-[#8BB5FF]"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <a
                  href={CAREER_HUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex w-full items-center justify-center gap-3 px-6 py-3.5 text-base sm:w-auto"
                  aria-label="Apply for Internship on Elite CareerHub (opens in a new tab)"
                >
                  Apply for Internship
                  <FaExternalLinkAlt className="text-sm" aria-hidden="true" />
                </a>
                <p className="mt-3 text-xs text-gray-500">
                  Opens Elite CareerHub in a new tab. This is an unpaid internship with no stipend.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default InternshipsPage
