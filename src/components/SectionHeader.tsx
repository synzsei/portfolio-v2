import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import logo from '../bento/bento-mark.svg?raw'
import './section-header.css'

export function SectionHeader({
  section,
  children,
}: {
  section: 'Blog' | 'Tools'
  children?: ReactNode
}) {
  const [open, setOpen] = useState(true)
  const toggle = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const mobile = matchMedia('(max-width: 840px)')
    const resize = () => setOpen(!mobile.matches)
    resize()
    function dismiss(e: PointerEvent) {
      if (mobile.matches && !bar.current?.contains(e.target as Node))
        setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && bar.current?.contains(document.activeElement)) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    mobile.addEventListener('change', resize)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      mobile.removeEventListener('change', resize)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header className="section-header">
      <nav ref={bar} aria-label="Main navigation" data-open={open}>
        <button
          className="section-toggle"
          ref={toggle}
          aria-controls="section-links"
          aria-expanded={open}
          aria-label={open ? 'Collapse navigation' : 'Expand navigation'}
          onClick={() => setOpen(!open)}
        >
          <i aria-hidden dangerouslySetInnerHTML={{ __html: logo }} />
          Synz
          <ChevronDown />
        </button>
        <div className="section-drawer" id="section-links" inert={!open}>
          <div>
            <div className="section-links">
              <a
                href="/tools/"
                aria-current={section === 'Tools' ? 'location' : undefined}
              >
                Tools
              </a>
              <a
                href="/blog/"
                aria-current={section === 'Blog' ? 'location' : undefined}
              >
                Blog
              </a>
              {children}
            </div>
          </div>
        </div>
        <a className="section-home" href="/">
          Portfolio <ArrowUpRight />
        </a>
      </nav>
    </header>
  )
}
