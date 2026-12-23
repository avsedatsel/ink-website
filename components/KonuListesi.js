import Link from 'next/link'
import KONULAR from './konular'

export default function KonuListesi({ lang, aktif }) {
  return (
    <nav className="konu-liste" aria-label={lang === 'tr' ? 'Konular' : 'Topics'}>
      {KONULAR.map(k => (
        <Link key={k.slug} href={'/konu/' + k.slug}
          className={k.slug === aktif ? 'konu-link active' : 'konu-link'}
          aria-current={k.slug === aktif ? 'page' : undefined}>
          {lang === 'en' ? k.en : k.tr}
        </Link>
      ))}
    </nav>
  )
}
