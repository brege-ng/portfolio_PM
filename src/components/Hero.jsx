import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
}

const tickerItems = [
  'DISCOVERY & ENTRETIENS',
  '3 ÉTUDES DE CAS PRODUIT',
  'CADRAGE MVP & USER STORIES',
  'PRIORISATION RICE & IMPACT / EFFORT',
  'JIRA · CONFLUENCE · TRELLO',
  'FIGMA · MIRO · NOTION',
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="absolute -inset-x-[10%] -inset-y-[20%] z-0 pointer-events-none animate-drift"
        style={{
          background:
            'radial-gradient(38% 45% at 78% 12%, rgb(var(--forest) / 0.10), transparent 70%), radial-gradient(30% 35% at 8% 82%, rgb(var(--amber) / 0.14), transparent 70%)',
        }}
      />
      <div className="pitch-grid absolute inset-0 z-0 pointer-events-none opacity-30" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-prose mx-auto px-7 pt-24 pb-20"
      >
        <motion.span variants={item} className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest uppercase text-forest">
          <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_0_3px_rgb(var(--amber)/0.18)] animate-pulse2" />
          Product Manager — Brazzaville, Congo
        </motion.span>

        <motion.h1 variants={item} className="text-[2.1rem] sm:text-5xl lg:text-[3.6rem] leading-[1.08] font-semibold text-ink mt-5 mb-6 max-w-[14ch]">
          Je transforme des problèmes utilisateurs en produits qu'on a envie d'utiliser.
        </motion.h1>

        <motion.p variants={item} className="text-lg text-ink-soft max-w-[52ch] mb-9">
          Ingénieur logiciel de formation, aujourd'hui Product Manager. Je pilote la découverte, le
          cadrage et la priorisation — du besoin identifié jusqu'au MVP livré.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-3 mb-14">
          <a
            href="#realisations"
            className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-3.5 rounded-full bg-forest text-white transition-all duration-200 hover:bg-forest-strong hover:-translate-y-0.5 hover:shadow-lg"
          >
            Explorer les réalisations
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="mailto:ngouloubrege10@gmail.com"
            className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-3.5 rounded-full border border-line-strong text-ink transition-all duration-200 hover:border-forest hover:text-forest hover:-translate-y-0.5"
          >
            Me contacter
          </a>
        </motion.div>
      </motion.div>

      <div className="relative z-10 border-t border-b border-line overflow-hidden py-3.5 group">
        <div className="flex w-max animate-ticker group-hover:[animation-play-state:paused]">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="font-mono text-xs tracking-wide text-ink-soft px-5 border-r border-line whitespace-nowrap">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
