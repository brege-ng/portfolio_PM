import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-line scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="max-w-wide mx-auto px-7"
      >
        <span className="font-mono text-xs font-medium tracking-widest uppercase text-forest">Contact</span>
        <h2 className="text-3xl sm:text-5xl font-semibold mt-2.5 mb-4 max-w-[16ch]">
          Discutons de votre prochain produit.
        </h2>
        <p className="text-ink-soft max-w-[48ch] mb-8 text-lg">
          Que vous ayez un besoin utilisateur à explorer ou un MVP à cadrer, je suis disponible pour en
          discuter.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:ngouloubrege10@gmail.com"
            className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-3.5 rounded-full bg-forest text-white transition-all duration-200 hover:bg-forest-strong hover:-translate-y-0.5 hover:shadow-lg"
          >
            ngouloubrege10@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/br%C3%A8ge-ngoulou-06058641b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-sm px-5 py-3.5 rounded-full border border-line-strong text-ink transition-all duration-200 hover:border-forest hover:text-forest hover:-translate-y-0.5"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45z" />
            </svg>
            LinkedIn
          </a>
        </div>
        <p className="font-mono text-xs text-ink-faint mt-6">Brazzaville, Congo — disponible en remote</p>
      </motion.div>
    </section>
  )
}
