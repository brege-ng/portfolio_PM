import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import Lightbox from './Lightbox'

import personas from '../assets/case-study/personas.png'
import painPoints from '../assets/case-study/pain-points.png'
import mindmap from '../assets/case-study/mindmap.png'
import mvpCanvas from '../assets/case-study/mvp-canvas.png'
import wireframes from '../assets/case-study/wireframes.png'

// Projet 2 Images (Tokende)
import tokendeHome from '../assets/case-study/projet2/tokende-home.png'
import tokendeProposer from '../assets/case-study/projet2/tokende-proposer.png'
import tokendeDashboard from '../assets/case-study/projet2/tokende-dashboard.png'
import tokendeAgile from '../assets/case-study/projet2/tokende-trello-agile.png'

// Projet 3 Images (Yango Brazzaville)
import yangoFlywheel from '../assets/case-study/projet3/yango-flywheel.png'
import yangoDriverDashboard from '../assets/case-study/projet3/yango-driver-dashboard.png'
import yangoValueProp from '../assets/case-study/projet3/yango-value-prop.png'
import yangoConfluence from '../assets/case-study/projet3/yango-confluence-docs.png'
import yangoJira from '../assets/case-study/projet3/yango-jira-board.png'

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

function StatCard({ target, max, suffix = '', note, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let current = 0
    const step = Math.max(1, Math.floor(target / 15))
    const start = setTimeout(function tick() {
      current = Math.min(target, current + step)
      setVal(current)
      if (current < target) setTimeout(tick, 70)
    }, delay)
    return () => clearTimeout(start)
  }, [inView, target, delay])

  const pct = max > 0 ? (target / max) * 100 : 100

  return (
    <div ref={ref} className="border border-line rounded-xl p-5 bg-raised">
      <div className="font-mono font-semibold text-3xl flex items-baseline gap-1">
        {val}{suffix}
        {max > 0 && <small className="text-lg text-ink-faint">/ {max}{suffix}</small>}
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
  const [activeProject, setActiveProject] = useState('sportconnect')
  const [lightboxImage, setLightboxImage] = useState(null)

  const projectsList = [
    {
      id: 'sportconnect',
      num: '01',
      title: 'SportConnect Congo',
      subtitle: 'Centralisation & Live score sportif national',
      badge: 'Discovery & MVP',
      role: 'Product Manager',
    },
    {
      id: 'tokende',
      num: '02',
      title: 'Tokende',
      subtitle: 'Covoiturage urbain inter-quartiers · Brazzaville',
      badge: 'Squad Agile',
      role: 'PM & Product Owner',
    },
    {
      id: 'yango',
      num: '03',
      title: 'Yango Brazzaville',
      subtitle: 'Repositionnement stratégique & Vision VTC',
      badge: 'Stratégie & OKRs',
      role: 'Product Manager',
    },
  ]

  const galleryDiscovery = [
    { src: personas, alt: 'Trois personas : étudiant supporter, salarié multi-sports, journaliste sportive', caption: '3 personas construits à partir des interviews' },
    { src: painPoints, alt: 'Tableau des points de friction identifiés, classés par fréquence', caption: 'Points de friction, classés par fréquence' },
  ]
  const galleryFraming = [
    { src: mindmap, alt: "Carte mentale d'idéation des fonctionnalités possibles", caption: 'Idéation des fonctionnalités candidates' },
    { src: mvpCanvas, alt: 'MVP Canvas distinguant la version 1 et les versions futures', caption: 'MVP Canvas — arbitrage v1 vs. plus tard' },
  ]

  const galleryTokendeScreens = [
    { src: tokendeHome, alt: 'Page d accueil Tokende avec recherche de trajet par quartiers à Brazzaville', caption: 'Page d accueil Tokende — Recherche par quartiers (Bacongo, Poto-Poto, Talangaï...)' },
    { src: tokendeProposer, alt: 'Formulaire de publication de trajet conducteur Tokende', caption: 'Publication conducteur — Choix départ/arrivée, horaire, places et tarif en FCFA' },
  ]
  const galleryTokendeOps = [
    { src: tokendeDashboard, alt: 'Tableau de bord de mobilité Tokende avec métriques en temps réel', caption: 'Dashboard métriques — Trajets disponibles, conducteurs actifs, note 4.7/5 et ventilation par quartier' },
    { src: tokendeAgile, alt: 'Tableau Trello de pilotage agile de la squad Olympus', caption: 'Pilotage agile Trello / Jira — Suivi des user stories et cérémonies de la squad' },
  ]

  const galleryYangoStrategy = [
    { src: yangoFlywheel, alt: 'Marketplace Flywheel Yango : Chauffeurs, Temps d attente, Passagers, Demande', caption: 'Marketplace Flywheel — Cercle vertueux offre chauffeurs et adoption passagers' },
    { src: yangoValueProp, alt: 'Piliers de proposition de valeur Yango : Cash & Mobile Money, Sécurité, Support', caption: 'Piliers de valeur — Intégration Mobile Money (MTN/Airtel), sécurité et support local' },
  ]
  const galleryYangoDriver = [
    { src: yangoDriverDashboard, alt: 'Driver Dashboard Yango avec transparence des revenus en FCFA', caption: 'Driver Dashboard — Transparence des gains journaliers en FCFA, courses et notation' },
  ]
  const galleryYangoAtlassian = [
    { src: yangoConfluence, alt: 'Espace Confluence Vision & Roadmap Yango avec les documents de recherche', caption: 'Confluence — Market research, Benchmark concurrentiel, One-page vision & OKRs' },
    { src: yangoJira, alt: 'Tableau Jira de suivi de projet et priorisation RICE pour Yango', caption: 'Jira Software — Suivi des phases de recherche, interviews, vision et scoring RICE' },
  ]

  return (
    <section id="realisations" className="py-22 border-t border-line scroll-mt-20">
      <div className="max-w-wide mx-auto px-7">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[60ch] mb-12"
        >
          <span className="font-mono text-xs font-medium tracking-widest uppercase text-forest">Réalisations</span>
          <h2 className="text-3xl sm:text-4xl font-semibold mt-2.5">Projets menés en tant que Product Manager</h2>
          <p className="text-ink-soft mt-3 text-[1.02rem]">
            Sélection de cas d'usage réels : discovery utilisateur, cadrage de MVP, arbitrage sous contrainte et stratégie produit.
          </p>
        </motion.div>

        {/* Project Selector Tabs */}
        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          {projectsList.map((p) => {
            const isSelected = activeProject === p.id
            return (
              <button
                key={p.id}
                onClick={() => setActiveProject(p.id)}
                className={`text-left p-5 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-forest bg-raised shadow-md'
                    : 'border-line bg-raised/40 hover:bg-raised hover:border-line-strong'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-semibold tracking-widest text-forest">
                    PROJET {p.num}
                  </span>
                  <span className="text-[0.7rem] font-mono border border-line-strong rounded-full px-2 py-0.5 text-ink-faint">
                    {p.badge}
                  </span>
                </div>
                <div className="font-semibold text-lg text-ink mb-1">{p.title}</div>
                <div className="text-xs text-ink-soft mb-3 line-clamp-1">{p.subtitle}</div>
                <div className="text-[0.78rem] font-mono text-ink-faint pt-2.5 border-t border-line/60 flex items-center justify-between">
                  <span>RÔLE — <b className="text-ink font-semibold">{p.role}</b></span>
                  <span className={isSelected ? 'text-forest font-medium' : 'text-ink-faint'}>
                    {isSelected ? '● Actif' : 'Voir →'}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* ===================== PROJET 01 : SPORTCONNECT CONGO ===================== */}
          {activeProject === 'sportconnect' && (
            <motion.div
              key="sportconnect"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-16">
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
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    OUTILS — <b className="text-ink font-semibold">Figma, Miro, Notion</b>
                  </span>
                </div>
              </div>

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
                      ['Découverte', '5 interviews utilisateurs pour comprendre les usages réels et identifier les frustrations de fond.'],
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

              <div className="mt-20 pt-14 border-t border-line">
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
              </div>
            </motion.div>
          )}

          {/* ===================== PROJET 02 : TOKENDE (COVOITURAGE URBAIN) ===================== */}
          {activeProject === 'tokende' && (
            <motion.div
              key="tokende"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-16">
                <span className="font-mono text-xs font-medium tracking-widest uppercase text-ink-faint">Projet 02</span>
                <h3 className="text-[2rem] sm:text-5xl font-semibold mt-2.5 mb-4">Tokende — Covoiturage Urbain</h3>
                <p className="text-lg text-ink-soft max-w-[58ch] mb-6">
                  À Brazzaville, les trajets inter-quartiers quotidiens imposent de combiner plusieurs transports
                  informels avec un coût et un temps d'attente imprévisibles. En tant que <b className="text-ink font-semibold">Product Manager & Product Owner (PM/PO)</b> au sein de la squad pluridisciplinaire <i>Olympus</i> (Akieni Academy), j'ai piloté la discovery, la modélisation du besoin et le cadrage agile d'une plateforme web mettant en relation conducteurs et passagers sur un même axe.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    RÔLE — <b className="text-ink font-semibold">Product Manager & Product Owner</b>
                  </span>
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    SQUAD — <b className="text-ink font-semibold">Olympus (PM, BAs, Devs, Data, Marketer)</b>
                  </span>
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    CONTEXTE — <b className="text-ink font-semibold">Akieni Academy · Simulation entreprise</b>
                  </span>
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    OUTILS — <b className="text-ink font-semibold">Trello, Jira, Figma, Miro</b>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-16">
                <Step num="01" title="Le problème">
                  <p className="text-ink-soft max-w-[66ch]">
                    Pour traverser la ville (par exemple de Bacongo vers Poto-Poto ou Talangaï), les habitants subissent des correspondances multiples et des hausses de prix arbitraires aux heures de pointe. Les automobilistes font le même trajet avec des places vides dans leur véhicule.
                  </p>
                  <p className="font-display font-medium text-xl sm:text-2xl border-l-[3px] border-amber pl-5 mt-5 max-w-[52ch]">
                    « Un seul trajet, d'un quartier à l'autre : relier les conducteurs qui roulent déjà aux passagers qui vont dans la même direction avec un prix clair en FCFA, des horaires connus et des conducteurs vérifiés. »
                  </p>
                </Step>

                <Step num="02" title="Ma démarche en squad produit">
                  <p className="text-ink-soft max-w-[66ch] mb-5">
                    J'ai assuré le double rôle de Product Manager (Discovery, cadrage amont) et Product Owner (spécifications, backlog, animation agile) pour coordonner l'équipe pluridisciplinaire.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      ["Discovery PM", "Entretiens exploratoires, personas, proposition de valeur (« Mbote na bino ! Boyei elamu na Tokende ») et cadrage initial transmis aux Business Analysts."],
                      ["Spécifications PO", "Accompagnement des BAs dans la formalisation du cahier des charges, FRD, BPMN et découpage en user stories avec critères d'acceptation."],
                      ["Pilotage & Sprint", "Priorisation du backlog V1, gestion des sprints sur Trello/Jira, alignement des développeurs Fullstack et Data Scientists."],
                    ].map(([title, desc]) => (
                      <div key={title} className="border border-line rounded-xl p-5 bg-raised">
                        <h5 className="font-semibold mb-1.5">{title}</h5>
                        <p className="text-sm text-ink-soft">{desc}</p>
                      </div>
                    ))}
                  </div>
                </Step>

                <Step num="03" title="Parcours utilisateur & Écrans clés du MVP">
                  <p className="text-ink-soft max-w-[66ch] mb-2">
                    L'interface a été épurée pour garantir une adoption immédiate : recherche par quartier de départ/arrivée avec filtres (date, heure, nombre de passagers) et formulaire fluide de publication de trajet pour les conducteurs.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    {galleryTokendeScreens.map((img) => (
                      <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
                    ))}
                  </div>
                </Step>

                <Step num="04" title="Pilotage agile & Tableau de bord analytics">
                  <p className="text-ink-soft max-w-[66ch]">
                    Pour piloter la squad et suivre la performance de la plateforme en conditions réelles, nous avons couplé le management agile du backlog à un tableau de bord analytique complet : trajets disponibles, conducteurs actifs, taux d'annulation et ventilation des prix moyens par quartier.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    {galleryTokendeOps.map((img) => (
                      <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
                    ))}
                  </div>
                </Step>

                <Step num="05" title="MVP livré & Arbitrages V1">
                  <p className="text-ink-soft max-w-[66ch] mb-4">
                    13 user stories livrées pour le MVP, focalisées sur le cœur d'usage, en réservant les intégrations tierces aux versions suivantes.
                  </p>
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {[
                      'Recherche dynamique par quartier',
                      'Publication trajet conducteur',
                      'Réservation & confirmation passager',
                      'Dashboard analytics & stats',
                      'Gestion des comptes & profils',
                      'Tarification libre en FCFA',
                    ].map((f) => (
                      <span key={f} className="text-sm px-3.5 py-2 rounded-full bg-forest/10 text-forest-strong dark:text-forest">
                        {f}
                      </span>
                    ))}
                    {[
                      'Paiement Mobile Money (MTN / Airtel)',
                      'Notifications SMS automatiques',
                      'Géolocalisation & GPS en direct',
                      'Chat interne conducteur-passager',
                    ].map((f) => (
                      <span key={f} className="text-sm px-3.5 py-2 rounded-full border border-line-strong text-ink-faint line-through">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-raised border border-line text-sm">
                    <b className="text-forest font-semibold">Arbitrage clé PM :</b> Privilégier la transparence du prix en FCFA et la clarté des points de rendez-vous avant le paiement en ligne afin de valider immédiatement l'adhésion des usagers sur le terrain.
                  </div>
                </Step>

                <Step num="06" title="Métriques & Performance de la plateforme">
                  <p className="text-ink-soft max-w-[66ch] mb-6">
                    Indicateurs clés mesurés lors de la simulation fonctionnelle sur les axes de circulation de Brazzaville :
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard target={15} max={15} note="trajets actifs répertoriés" delay={0} />
                    <StatCard target={8} max={10} note="conducteurs réguliers inscrits" delay={80} />
                    <StatCard target={18} max={20} note="réservations confirmées" delay={160} />
                    <StatCard target={90} max={100} suffix="%" note="taux de complétion des trajets (10% annulation)" delay={240} />
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-amber/10 text-sm">
                    Trajet vedette identifié : <b className="text-amber font-semibold">Bacongo → Poto-Poto</b> (4 réservations, prix moyen 525 FCFA) validant le corridor le plus demandé.
                  </div>
                </Step>

                <Step num="07" title="Roadmap post-MVP">
                  <p className="text-ink-soft max-w-[66ch] mb-5">
                    Fonctionnalités priorisées pour les prochains cycles de développement :
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      "Intégration Mobile Money (MTN / Airtel)",
                      "Notifications push et SMS",
                      "Suivi du véhicule en temps réel",
                      "Avis et commentaires passagers",
                      "Offres d'abonnements trajets travail",
                      "Badge conducteur certifié",
                    ].map((f) => (
                      <span key={f} className="text-sm px-3.5 py-2 rounded-full bg-amber/10 text-amber">
                        {f}
                      </span>
                    ))}
                  </div>
                </Step>
              </div>

              <div className="mt-20 pt-14 border-t border-line">
                <h4 className="text-xl sm:text-2xl font-semibold mb-8 max-w-[30ch]">
                  Ce que ce projet montre de ma pratique PM & PO
                </h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    ["Pilotage en squad pluridisciplinaire", "Capacité à animer et synchroniser développeurs fullstack, data scientists et business analysts autour d'un backlog partagé."],
                    ["Ancrage dans les usages locaux", "Conception d'un produit pensé pour les réalités de Brazzaville (repères de quartiers, monnaie locale, fluidité mobile)."],
                    ["Gestion par la donnée", "Intégration native des métriques de rétention et de volume pour piloter l'équilibre offre/demande."],
                  ].map(([title, desc]) => (
                    <div key={title} className="border border-line rounded-xl p-5 bg-raised">
                      <h5 className="font-semibold mb-1.5">{title}</h5>
                      <p className="text-sm text-ink-soft">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ===================== PROJET 03 : YANGO BRAZZAVILLE ===================== */}
          {activeProject === 'yango' && (
            <motion.div
              key="yango"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-16">
                <span className="font-mono text-xs font-medium tracking-widest uppercase text-ink-faint">Projet 03</span>
                <h3 className="text-[2rem] sm:text-5xl font-semibold mt-2.5 mb-4">Yango Brazzaville — Repositionnement Stratégique</h3>
                <p className="text-lg text-ink-soft max-w-[58ch] mb-6">
                  Après un premier retrait du marché et face au lancement de Gozem (super-app financée) et aux taxis informels, j'ai mené l'étude stratégique de repositionnement produit pour orchestrer le retour de Yango à Brazzaville : benchmark concurrentiel approfondi, modélisation de la flywheel marketplace, OKRs trimestriels, documentation complète sous <b className="text-ink font-semibold">Confluence</b> et priorisation RICE sur <b className="text-ink font-semibold">Jira</b>.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    RÔLE — <b className="text-ink font-semibold">Product Manager</b>
                  </span>
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    FOCUS — <b className="text-ink font-semibold">Market Research, Benchmark, OKRs, RICE</b>
                  </span>
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    SQUAD — <b className="text-ink font-semibold">Squad 4 · Akieni Academy</b>
                  </span>
                  <span className="font-mono text-xs border border-line-strong rounded-full px-3.5 py-1.5 text-ink-soft">
                    OUTILS — <b className="text-ink font-semibold">Jira Software, Confluence, Perplexity</b>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-16">
                <Step num="01" title="Le problème & l'opportunité de marché">
                  <p className="text-ink-soft max-w-[66ch]">
                    L'échec passé de Yango tenait en premier lieu à une économie chauffeur dégradée par des tarifs trop bas. Le nouveau contexte (stratégie nationale Congo Digital, adoption forte du Mobile Money MTN/Airtel, arrivée de Gozem) exigeait un repositionnement basé non sur une guerre des prix destructrice, mais sur la <b className="text-ink font-medium">confiance et la lisibilité bilatérale</b>.
                  </p>
                  <p className="font-display font-medium text-xl sm:text-2xl border-l-[3px] border-amber pl-5 mt-5 max-w-[52ch]">
                    « Redevenir la référence de la mobilité de confiance à Brazzaville : prix transparent affiché à l'avance, véhicule identifié et revenus prévisibles pour les chauffeurs. »
                  </p>
                </Step>

                <Step num="02" title="Benchmark concurrentiel approfondi">
                  <p className="text-ink-soft max-w-[66ch] mb-5">
                    Comparaison systématique des 3 acteurs sur les dimensions clés du marché brazzavillois :
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      ["Yango (Repositionné)", "VTC pur, expérience ultra simple et focalisée, prix affiché à l'avance, revenus chauffeurs transparents, paiement Cash + Mobile Money."],
                      ["Gozem (Super-app)", "Écosystème multi-services (VTC + livraison + fintech), programme V+ de crédit véhicule, levée de fonds SFI."],
                      ["Taxis traditionnels", "Disponibilité immédiate de rue, paiement cash exclusif, mais prix négociés, insécurité et surfacturation fréquente."],
                    ].map(([title, desc]) => (
                      <div key={title} className="border border-line rounded-xl p-5 bg-raised">
                        <h5 className="font-semibold mb-1.5">{title}</h5>
                        <p className="text-sm text-ink-soft">{desc}</p>
                      </div>
                    ))}
                  </div>
                </Step>

                <Step num="03" title="La Flywheel Marketplace & La proposition de valeur">
                  <p className="text-ink-soft max-w-[66ch] mb-2">
                    Sur une marketplace bilatérale de transport, pas de passager satisfait sans chauffeur disponible, et pas de chauffeur sans courses rentables. J'ai articulé la stratégie autour d'un cercle vertueux vertueux activé par la fidélisation de l'offre.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    {galleryYangoStrategy.map((img) => (
                      <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
                    ))}
                  </div>
                </Step>

                <Step num="04" title="Transparence & Économie Chauffeur (Driver Dashboard)">
                  <p className="text-ink-soft max-w-[66ch]">
                    Le levier fondamental du repositionnement réside dans la clarté financière offerte aux chauffeurs partenaires : suivi quotidien des gains nets en FCFA (ex. 18 400 FCFA / 8 courses), historique de notation et taux d'acceptation visible pour assurer une activité durable.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 mt-6 items-center">
                    {galleryYangoDriver.map((img) => (
                      <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
                    ))}
                    <div className="border border-line rounded-xl p-6 bg-raised">
                      <h5 className="font-semibold text-lg mb-2 text-ink">Piliers de confiance chauffeur</h5>
                      <ul className="text-sm text-ink-soft space-y-2.5 list-disc list-inside">
                        <li><b className="text-ink font-medium">Rémunération lisible :</b> commission fixe et prévisible.</li>
                        <li><b className="text-ink font-medium">Paiements réguliers :</b> versement direct via MTN MoMo / Airtel Money.</li>
                        <li><b className="text-ink font-medium">Optimisation du dispatch :</b> réduction drastique des kilomètres à vide.</li>
                        <li><b className="text-ink font-medium">Support dédié :</b> canal d'assistance direct pour les conducteurs.</li>
                      </ul>
                    </div>
                  </div>
                </Step>

                <Step num="05" title="Pilotage produit sous Confluence & Jira">
                  <p className="text-ink-soft max-w-[66ch] mb-4">
                    Toutes les phases du projet ont été documentées et orchestrées avec les standards de l'écosystème Atlassian :
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    {galleryYangoAtlassian.map((img) => (
                      <GalleryFrame key={img.caption} image={img} onOpen={setLightboxImage} />
                    ))}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-raised border border-line">
                      <h5 className="font-semibold mb-2">Documentation Confluence</h5>
                      <p className="text-sm text-ink-soft">
                        Rédaction des notes de marché, benchmark concurrentiel 360°, One-page Product Vision & OKRs, et Executive Summary pour aligner la squad.
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-raised border border-line">
                      <h5 className="font-semibold mb-2">Scoring RICE sous Jira</h5>
                      <p className="text-sm text-ink-soft">
                        Priorisation rationnelle des fonctionnalités et initiatives selon la formule RICE (Reach, Impact, Confidence, Effort) pour maximiser le ROI de chaque sprint.
                      </p>
                    </div>
                  </div>
                </Step>

                <Step num="06" title="Vision & OKRs trimestriels (Q1)">
                  <p className="text-ink-soft max-w-[66ch] mb-6">
                    Objectif principal : <i>« Faire de Yango le choix de confiance n°1 pour la mobilité urbaine à Brazzaville. »</i>
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <StatCard target={8000} max={8000} note="KR1 — Utilisateurs actifs mensuels (MAU) visés en Q1" delay={0} />
                    <StatCard target={40} max={100} suffix="%" note="KR2 — Taux de rétention M1 des nouveaux passagers (vs 25% ref)" delay={80} />
                    <StatCard target={400} max={400} note="KR3 — Chauffeurs actifs fidélisés avec revenu net garanti" delay={160} />
                  </div>
                </Step>

                <Step num="07" title="Roadmap de repositionnement">
                  <p className="text-ink-soft max-w-[66ch] mb-5">
                    Trajectoire d'extension progressive après la sécurisation du cœur VTC :
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      "Paiement digitalisé (MTN MoMo, Airtel Money)",
                      "Programme de fidélité récurrence passager",
                      "Partenariats entreprises (courses B2B)",
                      "Offre de courses partagées",
                      "Modules de livraison urbaine",
                      "Accompagnement équipement chauffeurs",
                    ].map((f) => (
                      <span key={f} className="text-sm px-3.5 py-2 rounded-full bg-amber/10 text-amber">
                        {f}
                      </span>
                    ))}
                  </div>
                </Step>
              </div>

              <div className="mt-20 pt-14 border-t border-line">
                <h4 className="text-xl sm:text-2xl font-semibold mb-8 max-w-[30ch]">
                  Ce que ce projet montre de ma pratique PM
                </h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    ["Vision stratégique bilatérale", "Capacité à diagnostiquer les faiblesses d'une marketplace à deux faces et à structurer un modèle économique viable."],
                    ["Maîtrise d'Atlassian (Jira & Confluence)", "Organisation rigoureuse de la documentation produit et priorisation objective par le framework RICE."],
                    ["Culture du résultat & OKRs", "Fixation d'objectifs mesurables et réalistes pour guider l'exécution et la rentabilité."],
                  ].map(([title, desc]) => (
                    <div key={title} className="border border-line rounded-xl p-5 bg-raised">
                      <h5 className="font-semibold mb-1.5">{title}</h5>
                      <p className="text-sm text-ink-soft">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </section>
  )
}
