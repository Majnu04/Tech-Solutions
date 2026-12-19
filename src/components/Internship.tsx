import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import {
  FaArrowRight,
  FaBriefcase,
  FaCertificate,
  FaChalkboardTeacher,
  FaClock,
  FaExternalLinkAlt,
  FaGlobe,
  FaGraduationCap,
  FaInfoCircle,
  FaLaptop,
  FaLaptopCode,
  FaUsers,
  FaWallet,
} from 'react-icons/fa'

const CAREER_HUB_URL = 'https://www.elitecareerhub.in'

const highlights = [
  {
    title: 'Technical Training and Guided Learning',
    description: 'Structured learning that helps you build practical, job-relevant technical foundations.',
    icon: <FaGraduationCap />,
  },
  {
    title: 'Hands-on Projects and Practical Assignments',
    description: 'Apply what you learn through guided assignments and real-world project work.',
    icon: <FaLaptopCode />,
  },
  {
    title: 'Mentor Guidance and Evaluation',
    description: 'Receive guidance, feedback and evaluation from mentors throughout the programme.',
    icon: <FaChalkboardTeacher />,
  },
  {
    title: 'Internship Completion Certificates',
    description: 'Certificates are issued on completion, subject to programme requirements.',
    icon: <FaCertificate />,
  },
]

const details = [
  { label: 'Internship Duration', value: '3 Months', icon: <FaClock /> },
  { label: 'Mode', value: 'Online', icon: <FaLaptop /> },
  { label: 'Internship Type', value: 'Unpaid', icon: <FaBriefcase /> },
  { label: 'Stipend', value: 'No stipend', icon: <FaWallet /> },
  {
    label: 'Proposed Intake',
    value: 'Up to 20 interns, subject to selection and available mentoring capacity',
    icon: <FaUsers />,
  },
  { label: 'Application Platform', value: 'Elite CareerHub', icon: <FaGlobe /> },
]

interface InternshipProps {
  showHeading?: boolean
  showDetailsLink?: boolean
}

const Internship = ({ showHeading = true, showDetailsLink = true }: InternshipProps) => {
  return (
    <section
      id="internships"
      aria-labelledby={showHeading ? 'internship-heading' : undefined}
      aria-label={showHeading ? undefined : 'Internship programme details'}
      className="section-container relative scroll-mt-24 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 15% 10%, rgba(37,99,235,0.10), transparent 40%), radial-gradient(circle at 85% 20%, rgba(34,197,94,0.07), transparent 40%)',
        }}
      />

      {showHeading && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-badge">Internships</span>
          <h2
            id="internship-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-6 mb-4"
          >
            Internship Opportunities at{' '}
            <span className="gradient-text">Elite Digital Solutions</span>
          </h2>
          <p className="text-base sm:text-lg text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
            Build practical technical skills through structured learning, hands-on assignments and
            real-world project experience. Explore internship opportunities with Elite Digital
            Solutions through our dedicated student learning platform, Elite CareerHub.
          </p>
        </motion.div>
      )}

      <div className="grid gap-6 lg:gap-8 lg:grid-cols-[1.05fr_0.95fr] items-start max-w-6xl mx-auto">
        {/* Programme highlights */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-5">
            Programme Highlights
          </h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="card p-5"
              >
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#2563EB]/12 text-lg text-[#8BB5FF]">
                  <span aria-hidden="true">{item.icon}</span>
                </div>
                <h4 className="text-base font-bold text-white leading-snug">{item.title}</h4>
                <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">{item.description}</p>
              </motion.li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-[#9CA3AF] leading-relaxed">
            All learning, assignments and mentor interaction take place online through Elite
            CareerHub.
          </p>
        </motion.div>

        {/* Programme details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              Programme Details
            </h3>
            <span className="rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#8BB5FF]">
              Online
            </span>
          </div>

          <dl className="mt-5 divide-y divide-white/10">
            {details.map((item) => (
              <div key={item.label} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 text-[#8BB5FF]" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-gray-500">{item.label}</dt>
                  <dd className="mt-0.5 text-sm sm:text-base font-medium text-gray-200">
                    {item.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div
            className="mt-5 flex items-start gap-3 rounded-xl border border-amber-400/40 bg-amber-400/10 p-4"
            role="note"
            aria-label="Unpaid internship disclosure"
          >
            <FaInfoCircle className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-amber-100">
              <strong className="font-semibold text-amber-200">This is an unpaid internship.</strong>{' '}
              No stipend is provided. Please review the programme details carefully before applying.
            </p>
          </div>

          <div className="mt-6">
            <a
              href={CAREER_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex w-full items-center justify-center gap-3 px-6 py-3.5 text-base"
              aria-label="Apply for Internship on Elite CareerHub (opens in a new tab)"
            >
              Apply for Internship
              <FaExternalLinkAlt className="text-sm" aria-hidden="true" />
            </a>
            <p className="mt-3 text-center text-xs text-gray-500">
              Applications are submitted on Elite CareerHub and open in a new tab.
            </p>

            {showDetailsLink && (
              <div className="mt-4 text-center">
                <RouterLink
                  to="/internships"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8BB5FF] transition-colors hover:text-white"
                >
                  View full internship details
                  <FaArrowRight className="text-xs" aria-hidden="true" />
                </RouterLink>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Internship
