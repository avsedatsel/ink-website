import Head from 'next/head'
import { useRouter } from 'next/router'

// Sitenin canlıda açıldığı asıl adres. sitemap.xml ve robots.txt ile aynı olmalı.
const SITE = 'https://www.ilahinizamvekainat.tr'

const SAYFALAR = {
  '/': {
    tr: ['1000 Soruda İlahi Nizam ve Kâinat (INK)', 'Bedri Ruhselman\'ın İlahi Nizam ve Kâinat adlı eserini 1000 soru ve cevapla, herkesin anlayabileceği bir dille anlatan ücretsiz kaynak. Sözlük, pratik bölüm ve PDF.'],
    en: ['1000 Questions About The Divine Order and the Universe (INK)', 'A free guide to Bedri Ruhselman\'s The Divine Order and the Universe in 1000 plain-language questions and answers, with a glossary, practical section and PDF.'],
  },
  '/sorular': {
    tr: ['1000 Soru ve Cevap | İlahi Nizam ve Kâinat', 'Ruh, madde, tekâmül, vicdan, spatyom, kader, reenkarnasyon ve zaman üzerine 1000 soru ve cevap. İlahi Nizam ve Kâinat\'ta anlatılanları konu konu okuyun veya arayın.'],
    en: ['1000 Questions and Answers | The Divine Order and the Universe', '1000 questions and answers on spirit, matter, evolution, conscience, fate, reincarnation and time, based on The Divine Order and the Universe.'],
  },
  '/sozluk': {
    tr: ['Kavramlar Sözlüğü | İlahi Nizam ve Kâinat', 'İlahi Nizam ve Kâinat\'a özgü kavramların günlük Türkçeyle açıklamaları: spatyom, tekâmül, vazife plânı, ünite, tesir, asli prensip ve diğerleri.'],
    en: ['Glossary of Terms | The Divine Order and the Universe', 'Plain-language explanations of the core concepts of The Divine Order and the Universe.'],
  },
  '/pratik': {
    tr: ['Hayatın Zor Anlarında INK | Pratik Uygulama', 'Kayıp ve benzeri zor hayat durumlarına İlahi Nizam ve Kâinat\'ın bakışı ve her konu için somut, pratik adımlar.'],
    en: ['INK for Life\'s Difficult Moments | Practical Guide', 'How The Divine Order and the Universe looks at difficult moments in life, with concrete practical steps for each topic.'],
  },
  '/icerik': {
    tr: ['Bölümler ve Konular | 1000 Soruda İlahi Nizam ve Kâinat', 'Kitabın 20 bölümü ve konuları: madde, düalite, kâinatlar, ruh, tekâmül, insan, vicdan, spatyom, kader, reenkarnasyon, dinler ve zaman.'],
    en: ['Chapters and Topics | The Divine Order and the Universe', 'The 20 chapters of the book: matter, duality, universes, spirit, evolution, the human, conscience, fate, reincarnation, religions and time.'],
  },
  '/onsoz': {
    tr: ['Önsöz | 1000 Soruda İlahi Nizam ve Kâinat', 'Sedat Sel\'in "1000 Soruda İlahi Nizam ve Kâinat" kitabı için yazdığı önsöz.'],
    en: ['Preface | 1000 Questions on The Divine Order and the Universe', 'Sedat Sel\'s preface to 1000 Questions on The Divine Order and the Universe.'],
  },
  '/kitap-ruhselman': {
    tr: ['Bedri Ruhselman ve İlahi Nizam ve Kâinat\'ın Hikâyesi', 'İlahi Nizam ve Kâinat kitabının hikâyesi ve Bedri Ruhselman\'ın hayatı.'],
    en: ['Bedri Ruhselman and the Story of The Divine Order and the Universe', 'The story of the book and the life of Bedri Ruhselman.'],
  },
  '/kitap-kaynak': {
    tr: ['Kitap ve Kaynak | İlahi Nizam ve Kâinat Nedir?', 'İlahi Nizam ve Kâinat nedir, nasıl ortaya çıktı? Kitap ve kaynağı hakkında temel sorular ve cevaplar.'],
    en: ['The Book and Its Source | What Is The Divine Order and the Universe?', 'Essential questions about The Divine Order and the Universe and its origins.'],
  },
  '/hakkinda': {
    tr: ['Bu Kitap Hakkında | 1000 Soruda İlahi Nizam ve Kâinat', '1000 Soruda İlahi Nizam ve Kâinat kitabını hazırlayanlar, kaynak eser ve ileri okuma önerileri.'],
    en: ['About This Book | 1000 Questions on The Divine Order and the Universe', 'The authors of the book, the source work and further reading.'],
  },
}

export default function Seo({ lang, seo }) {
  const { pathname } = useRouter()
  const sayfa = seo || SAYFALAR[pathname]
  if (!sayfa) return null
  const [baslik, aciklama] = sayfa[lang] || sayfa.tr
  const adres = SITE + (seo ? seo.yol : pathname)

  return (
    <Head>
      <title>{baslik}</title>
      <meta key="description" name="description" content={aciklama} />
      <link key="canonical" rel="canonical" href={adres} />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site_name" property="og:site_name" content="1000 Soruda İlahi Nizam ve Kâinat" />
      <meta key="og:title" property="og:title" content={baslik} />
      <meta key="og:description" property="og:description" content={aciklama} />
      <meta key="og:url" property="og:url" content={adres} />
      <meta key="og:image" property="og:image" content={SITE + '/icon-512.png'} />
    </Head>
  )
}
