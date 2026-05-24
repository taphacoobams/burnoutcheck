const RESOURCES = [
  {
    name: '3114 — Prévention suicide',
    url: 'https://3114.fr',
    desc: 'Numéro national gratuit, 24h/24, 7j/7.',
  },
  {
    name: 'ANXIété.fr',
    url: 'https://www.anxiete.fr',
    desc: 'Informations et orientation sur l\'anxiété et le stress.',
  },
  {
    name: 'Santé publique France',
    url: 'https://www.santepubliquefrance.fr/determinants-de-sante/travail/article/burn-out-et-sante-au-travail',
    desc: 'Ressources officielles sur le burnout et la santé au travail.',
  },
  {
    name: 'Médecine du travail',
    url: 'https://travail-emploi.gouv.fr/sante-au-travail',
    desc: 'Informations sur le suivi médical en entreprise.',
  },
]

export default function ResourcesSection({ compact = false }) {
  return (
    <section className={compact ? '' : 'mx-auto max-w-3xl px-6 py-8'}>
      {!compact && (
        <>
          <h2 className="text-xl font-semibold page-heading">Ressources d&apos;aide</h2>
          <p className="mt-2 text-sm page-muted">
            Orientation uniquement — BurnoutCheck ne remplace pas un suivi médical ou psychologique.
          </p>
        </>
      )}
      <ul className={`grid gap-3 ${compact ? 'mt-0' : 'mt-6'}`}>
        {RESOURCES.map((r) => (
          <li key={r.url}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-gray-200 bg-white/80 p-4 transition hover:border-brand-400/50 hover:bg-brand-50/50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-brand-500/10"
            >
              <span className="font-medium text-brand-700 dark:text-brand-300">{r.name}</span>
              <p className="mt-1 text-xs page-muted">{r.desc}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
