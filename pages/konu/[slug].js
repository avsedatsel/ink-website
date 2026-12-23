import Link from 'next/link'
import useLang from '../../components/useLang'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import KonuListesi from '../../components/KonuListesi'
import KONULAR from '../../components/konular'

export default function Konu({ konu, sorular, onceki, sonraki }) {
  const [lang, setLang] = useLang()
  const tr = lang === 'tr'
  const ad = k => (tr ? k.tr : k.en)

  return (
    <>
      <Nav lang={lang} setLang={setLang} />
      <main className="page-wrap konu-wrap">
        <div className="konu-yol">
          <Link href="/sorular">{tr ? '1000 Soru' : '1000 Questions'}</Link> › {ad(konu)}
        </div>
        <h1 className="page-title">{ad(konu)}</h1>
        <p className="konu-giris">
          {tr
            ? `İlahi Nizam ve Kâinat'a göre ${konu.tr}: ${sorular.length} soru ve cevap (${sorular[0].no}–${sorular[sorular.length - 1].no}).`
            : `${konu.en} according to The Divine Order and the Universe: ${sorular.length} questions and answers (${sorular[0].no}–${sorular[sorular.length - 1].no}).`}
        </p>

        {sorular.map(s => (
          <section key={s.no} id={'soru-' + s.no} className="konu-soru">
            <h2><span className="soru-no">{s.no}.</span> {tr ? s.soru : (s.soru_en || s.soru)}</h2>
            <p>{tr ? s.cevap : (s.cevap_en || s.cevap)}</p>
          </section>
        ))}

        <div className="konu-gecis">
          {onceki ? <Link href={'/konu/' + onceki.slug}>← {ad(onceki)}</Link> : <span />}
          {sonraki ? <Link href={'/konu/' + sonraki.slug}>{ad(sonraki)} →</Link> : <span />}
        </div>

        <h2 className="konu-altbaslik">{tr ? 'Diğer konular' : 'Other topics'}</h2>
        <KonuListesi lang={lang} aktif={konu.slug} />
      </main>
      <Footer lang={lang} />
    </>
  )
}

export function getStaticPaths() {
  return { paths: KONULAR.map(k => ({ params: { slug: k.slug } })), fallback: false }
}

// Açıklama en fazla ~155 karakter olsun diye tam sorular sığdığı kadar eklenir.
function aciklama(bas, sorular) {
  let metin = bas
  for (const s of sorular) {
    if ((metin + ' ' + s).length > 155) break
    metin += ' ' + s
  }
  return metin
}

export async function getStaticProps({ params }) {
  const tumu = (await import('../../data/sorular.json')).default
  const i = KONULAR.findIndex(k => k.slug === params.slug)
  const konu = KONULAR[i]
  const sorular = tumu
    .filter(s => s.kat === konu.kat)
    .map(({ no, soru, cevap, soru_en = '', cevap_en = '' }) => ({ no, soru, cevap, soru_en, cevap_en }))
  const n = sorular.length

  return {
    props: {
      konu, sorular,
      onceki: KONULAR[i - 1] || null,
      sonraki: KONULAR[i + 1] || null,
      seo: {
        yol: '/konu/' + konu.slug,
        tr: [`${konu.tr}: ${n} Soru ve Cevap | İlahi Nizam ve Kâinat`, aciklama(`${konu.tr}: ${n} soru ve cevap.`, sorular.map(s => s.soru))],
        en: [`${konu.en}: ${n} Questions and Answers | The Divine Order and the Universe`, aciklama(`${n} questions and answers on ${konu.en}.`, sorular.map(s => s.soru_en))],
      },
    },
  }
}
