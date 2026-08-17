export default function Footer() {
  return (
    <footer className="border-t border-line py-6">
      <div className="max-w-wide mx-auto px-7 flex flex-wrap justify-between gap-3 text-xs text-ink-faint">
        <span>© 2026 Brège Ngoulou — Product Manager</span>
        <div className="flex gap-4">
          <a href="mailto:ngouloubrege10@gmail.com" className="hover:text-forest transition-colors">
            ngouloubrege10@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/br%C3%A8ge-ngoulou-06058641b"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
