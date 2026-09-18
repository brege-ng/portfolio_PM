import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
}

const facts = [
  { label: 'Localisation', value: 'Brazzaville, Congo' },
  { label: 'Formation', value: 'Licence Génie Logiciel · PM Foundations' },
  { label: 'Focus', value: 'Discovery, cadrage MVP, priorisation RICE, OKRs' },
  { label: 'Outils', value: 'Jira, Confluence, Trello, Figma, Miro, Notion' },
]

export default function About() {
  return (
    <section id="profil" className="py-22 border-t border-line scroll-mt-20">
      <div className="max-w-wide mx-auto px-7">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[60ch] mb-11"
        >
          <span className="font-mono text-xs font-medium tracking-widest uppercase text-forest">Profil</span>
          <h2 className="text-3xl sm:text-4xl font-semibold mt-2.5">Du code au produit</h2>
        </motion.div>

        <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-4 text-ink-soft text-[1.02rem] leading-relaxed"
          >
            <p>
              Diplômé en Génie Logiciel (Licence, CFI‑CIRAS, Brazzaville), je suis passé du
              développement au produit pour être au plus près des utilisateurs et des décisions qui
              comptent réellement. Cette base technique m'aide à cadrer des besoins avec les équipes de
              développement sans perdre de vue l'utilisateur final.
            </p>
            <p>
              Formé aux fondamentaux du Product Management (Akieni Academy), j'applique aujourd'hui
              cette double casquette — technique et produit — sur des projets ancrés dans des besoins
              concrets : SportConnect Congo (centralisation sportive), Tokende (covoiturage urbain en squad agile), le repositionnement stratégique de Yango à Brazzaville ou encore Zando Prix (comparateur des prix des marchés).
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-raised border border-line rounded-xl px-6"
          >
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-4 ${
                  i > 0 ? 'border-t border-line' : ''
                }`}
              >
                <span className="font-mono text-[0.7rem] tracking-widest uppercase text-ink-faint pt-0.5 shrink-0">
                  {f.label}
                </span>
                <span className="text-sm sm:text-right">{f.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
