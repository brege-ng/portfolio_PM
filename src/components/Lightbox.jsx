import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] bg-black/85 flex items-center justify-center p-8 sm:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-5 right-6 text-2xl leading-none text-bg"
            aria-label="Fermer"
            onClick={onClose}
          >
            &times;
          </button>
          <motion.img
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={image.src}
            alt={image.alt}
            className="max-w-full max-h-[86vh] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-0 right-0 text-center text-bg/90 text-sm font-mono">
            {image.alt}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
