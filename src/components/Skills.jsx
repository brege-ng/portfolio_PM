import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

const skills = [
  {
    title: 'Discovery & recherche',
    desc: "Interviews utilisateurs, personas, user journeys, benchmark concurrentiel et identification des points de friction.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15.5 15.5L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Cadrage & priorisation',
    desc: 'Scoring RICE, matrice Impact / Effort, MVP Canvas, arbitrage du périmètre pour maximiser la valeur au moindre coût.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="6.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="9" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Pilotage produit & Squad',
    desc: 'Définition d\'OKRs, animation de sprints agiles (Scrum/Kanban), synchronisation dev/data/BA et validation terrain.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2.5 15L6.5 8L10 11.5L15.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.5 3.5H15.5V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Outils & collaboration',
    desc: "Jira & Trello pour le suivi de sprint, Confluence & Notion pour la documentation produit, Figma & Miro pour le design.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2.5" y="2.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="9.5" y="9.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8.5 5.5H12A2 2 0 0 1 14 7.5V9.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function Skills() {
  return (
    <section id="competences" className="py-22 border-t border-line scroll-mt-20">
      <div className="max-w-wide mx-auto px-7">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-[60ch] mb-11"
        >
          <span className="font-mono text-xs font-medium tracking-widest uppercase text-forest">Compétences</span>
          <h2 className="text-3xl sm:text-4xl font-semibold mt-2.5">Comment je travaille</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {skills.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="bg-raised border border-line rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-forest hover:shadow-lg"
            >
              <div className="w-9 h-9 rounded-lg bg-forest/10 text-forest flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="font-body font-bold text-[1.02rem] mb-2">{s.title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
