import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Lightbox from './Lightbox'

import personas from '../assets/case-study/personas.png'
import painPoints from '../assets/case-study/pain-points.png'
import mindmap from '../assets/case-study/mindmap.png'
import mvpCanvas from '../assets/case-study/mvp-canvas.png'
import wireframes from '../assets/case-study/wireframes.png'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

function Step({ num, title, children }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="grid grid-cols-[44px_1fr] sm:grid-cols-[64px_1fr] gap-4 sm:gap-6"
    >
      <div className="font-mono text-sm text-ink-faint pt-1">
        {num}
        <em className="hidden sm:block not-italic w-[30px] h-px bg-line-strong mt-2.5" />
      </div>
      <div>
        <h4 className="text-xl sm:text-2xl font-semibold mb-3">{title}</h4>
        {children}
      </div>
    </motion.div>
  )
}

function GalleryFrame({ image, onOpen }) {
  return (
    <figure className="m-0">
      <button
        onClick={() => onOpen(image)}
        className="block w-full border border-line rounded-xl overflow-hidden bg-sunken cursor-zoom-in transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <img src={image.src} alt={image.alt} loading="lazy" className="w-full h-full object-cover" />
      </button>
      <figcaption className="mt-2.5 text-[0.82rem] text-ink-faint">{image.caption}</figcaption>
    </figure>
  )
}

function StatCard({ target, max, note, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let current = 0
    const start = setTimeout(function tick() {
      current += 1
      setVal(current)
      if (current < target) setTimeout(tick, 130)
    }, delay)
    return () => clearTimeout(start)
  }, [inView, target, delay])

  const pct = (target / max) * 100

  return (
    <div ref={ref} className="border border-line rounded-xl p-5 bg-raised">
      <div className="font-mono font-semibold text-3xl flex items-baseline gap-1">
        {val}
        <small className="text-lg text-ink-faint">/ {max}</small>
      </div>
      <div className="h-[5px] rounded-full bg-line my-3 overflow-hidden">
        <div
          className="h-full rounded-full bg-forest transition-[width] duration-[1100ms] ease-out"
          style={{ width: inView ? `${pct}%` : '0%' }}
        />
      </div>
      <p className="text-sm text-ink-soft">{note}</p>
    </div>
  )
}

export default function Realisations() {
  const [lightboxImage, setLightboxImage] = useState(null)

  const galleryDiscovery = [
    { src: personas, alt: 'Trois personas : étudiant supporter, salarié multi-sports, journaliste sportive', caption: '3 personas construits à partir des interviews' },
    { src: painPoints, alt: 'Tableau des points de friction identifiés, classés par fréquence', caption: 'Points de friction, classés par fréquence' },
  ]
  const galleryFraming = [
    { src: mindmap, alt: "Carte mentale d'idéation des fonctionnalités possibles", caption: 'Idéation des fonctionnalités candidates' },
    { src: mvpCanvas, alt: 'MVP Canvas distinguant la version 1 et les versions futures', caption: 'MVP Canvas — arbitrage v1 vs. plus tard' },
  ]

  return (
    <section id="realisations" className="py-22 border-t border-line scroll-mt-20">
      <div className="max-w-wide mx-auto px-7">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[60ch] mb-16"
        >
          <span className="font-mono text-xs font-medium tracking-widest uppercase text-forest">Réalisations</span>
          <h2 className="text-3xl sm:text-4xl font-semibold mt-2.5">Projets menés en tant que Product Manager</h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <span className="font-mono text-xs font-medium tracking-widest uppercase text-ink-faint">Projet 01</span>
          <h3 className="text-[2rem] sm:text-5xl font-semibold mt-2.5 mb-4">SportConnect Congo</h3>
          <p className="text-lg text-ink-soft max-w-[58ch] mb-6">
            Au Congo, des millions de supporters suivent les compétitions nationales, mais l'information
            sportive est éclatée entre Facebook, WhatsApp, la radio et la télévision. J'ai mené la
            discovery puis la conception d'un produit unique centralisant matchs, résultats, classements
            et actualités du sport congolais en temps réel.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
              RÔLE — <b className="text-ink font-semibold">Product Manager</b>
            </span>
            <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
              DURÉE — <b className="text-ink font-semibold">Sprint de 3 jours</b>
            </span>
            <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
              SPORTS — <b className="text-ink font-semibold">Football, basket, hand, boxe, judo</b>
            </span>
          </div>
        </motion.div>

        <div className="flex flex-col gap-16">
          <Step num="01" title="Le problème">
            <p className="text-ink-soft max-w-[66ch]">
              Pour suivre une simple rencontre, un supporter doit aujourd'hui jongler entre plusieurs
              plateformes avant de trouver l'horaire, le score ou le classement. L'information arrive
              tard, incomplète, et sans source fiable centralisée.
            </p>
            <p className="font-display font-medium text-xl sm:text-2xl border-l-[3px] border-amber pl-5 mt-5 max-w-[52ch]">
              « Comment permettre aux supporters congolais de suivre facilement les compétitions
              nationales — football, basketball, handball, boxe, judo — en temps réel, depuis une seule
              application ? »
            </p>
          </Step>

          <Step num="02" title="Ma démarche">
            <p className="text-ink-soft max-w-[66ch] mb-5">
              J'ai structuré le travail en trois temps forts, sur un sprint de 3 jours.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                ['Découverte', "5 interviews utilisateurs pour comprendre les usages réels et identifier les frustrations de fond."],
                ['Analyse', 'Synthèse des entretiens, 3 personas et user journey pour localiser les points de friction.'],
                ['Conception', 'Idéation, priorisation Impact/Effort, définition du MVP, wireframes, prototype, tests.'],
              ].map(([title, desc]) => (
                <div key={title} className="border border-line rounded-xl p-5 bg-raised">
                  <h5 className="font-semibold mb-1.5">{title}</h5>
                  <p className="text-sm text-ink-soft">{desc}</p>
                </div>
              ))}
            </div>
          </Step>

          <Step num="03" title="Ce que j'ai appris des utilisateurs">
            <p className="text-ink-soft max-w-[66ch] mb-2">
              Trois profils sont ressortis, avec des besoins distincts mais un fond commun : l'
              <b className="text-ink font-medium">étudiant supporter</b> veut le score en direct et des
              notifications, l'<b className="text-ink font-medium">actif multi-sports</b> veut consulter
              vite l'essentiel pendant sa pause, la{' '}
              <b className="text-ink font-medium">journaliste sportive</b> veut des données fiables et de
              l'historique.
            </p>
            <p className="text-ink-soft max-w-[66ch]">
              Le user journey a confirmé le pic de frustration : pendant et juste après le match, quand
              le supporter rafraîchit Facebook sans trouver de score en direct, et découvre le résultat
              trop tard.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {galleryDiscovery.map((img) => (
                <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
              ))}
            </div>
          </Step>

          <Step num="04" title="Décisions produit : priorisation">
            <p className="text-ink-soft max-w-[66ch]">
              Face à une longue liste de fonctionnalités possibles, j'ai arbitré via une matrice
              Impact/Effort pour concentrer le MVP sur la valeur maximale au moindre coût de
              développement. Cet arbitrage est le cœur de mon travail : dire non aux fonctionnalités
              séduisantes mais coûteuses pour livrer vite ce qui compte.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {galleryFraming.map((img) => (
                <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
              ))}
            </div>
          </Step>

          <Step num="05" title="MVP livré">
            <p className="text-ink-soft max-w-[66ch] mb-4">
              Retenu — fort impact, effort maîtrisé — puis écarté de la v1 — effort élevé, impact
              différé, reporté aux itérations suivantes.
            </p>
            <div className="flex flex-wrap gap-2.5 mb-6">
              {['Live score', 'Résultats', 'Calendrier', 'Classements', 'Notifications', 'Actualités'].map((f) => (
                <span key={f} className="text-sm px-3.5 py-2 rounded-full bg-forest/10 text-forest-strong dark:text-forest">
                  {f}
                </span>
              ))}
              {['Résumés vidéo', 'Chat supporters', 'Streaming'].map((f) => (
                <span key={f} className="text-sm px-3.5 py-2 rounded-full border border-line-strong text-ink-faint line-through">
                  {f}
                </span>
              ))}
            </div>
            <GalleryFrame
              image={{ src: wireframes, alt: 'Wireframes basse fidélité : connexion, accueil, actualités, classement', caption: 'Wireframes basse fidélité des écrans clés du MVP' }}
              onOpen={setLightboxImage}
            />
          </Step>

          <Step num="06" title="Résultats des tests">
            <p className="text-ink-soft max-w-[66ch] mb-6">
              Prototype testé auprès de 5 utilisateurs sur des scénarios réels : trouver le prochain
              match, consulter un résultat, recevoir une notification, lire le classement.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard target={5} max={5} note="trouvent rapidement un résultat" delay={0} />
              <StatCard target={5} max={5} note="veulent suivre plusieurs sports — positionnement multi-sports validé" delay={80} />
              <StatCard target={4} max={5} note="apprécient les notifications" delay={160} />
              <StatCard target={4} max={5} note="réclament plus de statistiques" delay={240} />
            </div>
            <div className="mt-6 p-4 rounded-xl bg-amber/10 text-sm">
              Signal fort sur la demande de <b className="text-amber font-semibold">statistiques détaillées</b> →
              priorisée pour la roadmap. Ce qui fonctionne : interface simple, navigation intuitive, Live
              Score plébiscité.
            </div>
          </Step>

          <Step num="07" title="Roadmap post-MVP">
            <p className="text-ink-soft max-w-[66ch] mb-5">
              Les tests ont directement nourri les prochaines itérations.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {['Statistiques détaillées', 'Historique des rencontres', 'Favoris', 'Recherche avancée', 'Mode sombre', 'Billetterie', 'Streaming (sous réserve des droits)'].map((f) => (
                <span key={f} className="text-sm px-3.5 py-2 rounded-full bg-amber/10 text-amber">
                  {f}
                </span>
              ))}
            </div>
          </Step>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 pt-14 border-t border-line"
        >
          <h4 className="text-xl sm:text-2xl font-semibold mb-8 max-w-[30ch]">
            Ce que ce projet montre de ma pratique PM
          </h4>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              ['Partir du problème, pas de la solution', "J'ai investi la moitié du sprint en discovery avant de dessiner un seul écran."],
              ['Décider sous contrainte', 'La matrice Impact/Effort a transformé une liste de souhaits en un MVP livrable.'],
              ['Boucler avec la preuve', 'Chaque choix du MVP a été confronté à de vrais utilisateurs ; les tests alimentent la roadmap, pas mon intuition.'],
            ].map(([title, desc]) => (
              <div key={title} className="border border-line rounded-xl p-5 bg-raised">
                <h5 className="font-semibold mb-1.5">{title}</h5>
                <p className="text-sm text-ink-soft">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  )
}
