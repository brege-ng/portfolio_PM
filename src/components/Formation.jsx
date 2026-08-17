import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

const docs = [
  {
    title: 'Licence en Génie Logiciel',
    issuer: 'CFI-CIRAS — Centre de Formation en Informatique, Brazzaville',
    meta: [
      ['Session', 'Août 2023'],
      ['Mention', 'Bien'],
    ],
    href: '/documents/licence-genie-logiciel.pdf',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2.5L18 6.5L10 10.5L2 6.5L10 2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M5.5 8.7V13C5.5 14.5 7.5 16 10 16C12.5 16 14.5 14.5 14.5 13V8.7" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: 'Foundations of Product Management',
    issuer: 'Akieni Academy — Phase 1',
    meta: [
      ['Complété', '4 juillet 2026'],
      ['N°', '147670'],
    ],
    href: '/documents/certificat-product-management.pdf',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="8" r="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 12.3L6 17.5L10 15.3L14 17.5L13 12.3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Formation() {
  return (
    <section id="formation" className="py-22 border-t border-line scroll-mt-20">
      <div className="max-w-wide mx-auto px-7">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[60ch] mb-11"
        >
          <span className="font-mono text-xs font-medium tracking-widest uppercase text-forest">Formation</span>
          <h2 className="text-3xl sm:text-4xl font-semibold mt-2.5">Diplôme & certification</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {docs.map((d) => (
            <motion.div
              key={d.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="border border-line rounded-2xl bg-raised p-7 flex flex-col gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-forest hover:shadow-lg"
            >
              <div className="w-10 h-10 rounded-lg bg-amber/10 text-amber flex items-center justify-center">
                {d.icon}
              </div>
              <h3 className="text-lg font-semibold">{d.title}</h3>
              <div className="text-sm text-ink-soft">{d.issuer}</div>
              <div className="flex flex-wrap gap-2">
                {d.meta.map(([label, value]) => (
                  <span key={label} className="font-mono text-xs border border-line-strong rounded-full px-3 py-1.5 text-ink-soft">
                    {label} — <b className="text-ink font-semibold">{value}</b>
                  </span>
                ))}
              </div>
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto self-start inline-flex items-center gap-1.5 text-sm font-semibold text-forest pt-2 hover:text-forest-strong"
              >
                Voir le document
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <path d="M3 10L10 3M10 3H4.5M10 3V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
