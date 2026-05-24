import { Link } from 'react-router-dom'
import { LINKS } from '../config/links'
import { IconEmail, IconGitHub, IconLinkedIn, IconPortfolio } from './SocialIcons'

const socialLinks = [
  { label: 'GitHub — code source', href: LINKS.githubRepo, Icon: IconGitHub },
  { label: 'LinkedIn', href: LINKS.linkedin, Icon: IconLinkedIn },
  { label: 'Portfolio', href: LINKS.portfolio, Icon: IconPortfolio },
  { label: `Email — ${LINKS.emailLabel}`, href: LINKS.email, Icon: IconEmail },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-surface-900/90">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
          <div className="text-center md:text-left">
            <Link to="/" className="text-lg font-semibold">
              Burnout<span className="text-brand-400">Check</span>
            </Link>
            <p className="mt-2 max-w-md text-sm text-gray-500">
              Évaluation informative du risque de burnout — ne remplace pas un avis médical ou RH.{' '}
              <Link to="/faq" className="text-brand-400 hover:text-brand-300">
                FAQ
              </Link>
            </p>
            <p className="mt-3 text-xs text-gray-600">
              © {new Date().getFullYear()} Moustapha Sambe
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <p className="sr-only">Réseaux et contact — Moustapha Sambe</p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  title={label}
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface-800 text-gray-400 transition hover:border-brand-500/40 hover:bg-brand-600/10 hover:text-brand-300"
                >
                  <Icon className="h-5 w-5 transition group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
