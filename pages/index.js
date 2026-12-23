import { useState } from 'react'
import Link from 'next/link'
import useLang from '../components/useLang'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import InstallButton from '../components/InstallButton'

export default function Home() {
  const [lang, setLang] = useLang()
  const tr = lang === 'tr'

  return (
    <>
      <Nav lang={lang} setLang={setLang} />
      <div className="hero">
        <div className="hero-eyebrow">Sedat Sel + Claude / 2026</div>
        <h1>
          <span style={{color:'var(--gold)'}}>
            {tr ? '1000 Soruda' : '1000 Questions About'}
          </span>
          <br />
          {tr ? 'İlahi Nizam ve Kâinat' : 'The Divine Order and the Universe'}
        </h1>
        <p className="hero-sub">
          {tr ? 'INK sistemini herkesin anlayabileceği bir dilde.' : '1000 questions about the universe and the soul.'}
        </p>
        <div className="hero-btns">
          <Link href="/sorular" className="btn-gold">
            {tr ? '1000 Soruyu Oku' : 'Read 1000 Questions'}
          </Link>
          <a href="/INK_KITAP_TAMAMI.pdf" target="_blank" rel="noopener" className="btn-outline">
            {tr ? 'Türkçe PDF' : 'Turkish PDF'}
          </a>
          <a href="/INK_1000_Questions_English.pdf" target="_blank" rel="noopener" className="btn-outline">
            {tr ? 'İngilizce PDF' : 'English PDF'}
          </a>
          <InstallButton lang={lang} />
        </div>
        <div className="hero-stats">
          <div><span className="stat-num">1000</span><span className="stat-lbl">{tr ? 'Soru' : 'Q and A'}</span></div>
          <div><span className="stat-num">20</span><span className="stat-lbl">{tr ? 'Bölüm' : 'Sections'}</span></div>
          <div><span className="stat-num">57</span><span className="stat-lbl">{tr ? 'Kavram' : 'Concepts'}</span></div>
          <div><span className="stat-num">319</span><span className="stat-lbl">{tr ? 'Sayfa' : 'Pages'}</span></div>
        </div>

        <div className="kaynak-box">
          <div className="kaynak-baslik">
            {tr ? 'KAYNAK ESERLER' : 'SOURCE WORKS'}
          </div>
          <div className="kaynak-links">
            <a href="https://www.kitapyurdu.com/kitap/ilahi-nizam-ve-kainat-orijinal-ciltli/299211.html" target="_blank" rel="noopener" className="kaynak-link">
              {tr ? 'Orijinal INK (Bedri Ruhselman, 1959) - Kitapyurdu' : 'Original INK (Bedri Ruhselman, 1959) - Kitapyurdu'}
            </a>
            <a href="https://www.kitapyurdu.com/kitap/ilahi-nizam-ve-kainat-gunumuz-turkcesi-karton-kapak/354598.html" target="_blank" rel="noopener" className="kaynak-link">
              {tr ? 'INK - Günümüz Türkçesi - Kitapyurdu' : 'INK - Modern Turkish Edition - Kitapyurdu'}
            </a>
            <a href="https://nek.istanbul.edu.tr/ekos/TEZ/ET001444.pdf" target="_blank" rel="noopener" className="kaynak-link">
              {tr ? 'Tez: Bedri Ruhselman ve Metafizik Görüşleri (İstanbul Üniversitesi)' : 'Thesis: Bedri Ruhselman and His Metaphysical Views (Istanbul University)'}
            </a>
          </div>
        </div>
      </div>

      <div style={{padding:'0 24px 8px'}}>
        <div style={{fontSize:11,letterSpacing:3,color:'var(--text3)',fontFamily:'system-ui',marginBottom:12}}>
          {tr ? 'KİTAP BÖLÜMLERİ' : 'BOOK SECTIONS'}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:10}}>
          {[
            {href:'/onsoz',           tr:'ÖNSÖZ',                    en:'PREFACE'},
            {href:'/kitap-ruhselman', tr:'KİTAP VE BEDRİ RUHSELMAN', en:'BOOK AND BEDRI RUHSELMAN'},
            {href:'/icerik',          tr:'BÖLÜMLER VE KONULAR',       en:'CHAPTERS AND TOPICS'},
            {href:'/kitap-kaynak',    tr:'KİTAP VE KAYNAK',           en:'BOOK AND ITS SOURCE'},
            {href:'/pratik',          tr:'PRATİK HAYAT',              en:'PRACTICAL LIFE'},
            {href:'/sozluk',          tr:'KAVRAMLAR SÖZLÜĞÜ',         en:'GLOSSARY'},
          ].map(s => (
            <Link key={s.href} href={s.href}
              style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8,
                padding:'16px 12px',background:'var(--bg2)',borderRadius:12,
                border:'1px solid var(--border2)',textDecoration:'none',
                color:'var(--text1)',textAlign:'center'}}>
              <span style={{fontSize:11,fontWeight:700,letterSpacing:1,lineHeight:1.3,
                color:'var(--text2)',fontFamily:'system-ui'}}>
                {tr ? s.tr : s.en}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="features">
        <Link href="/sorular" className="feat-card" style={{display:'block'}}>
          <div className="feat-icon">*</div>
          <div className="feat-title">{tr ? '1000 Soru ve Cevap' : '1000 Questions and Answers'}</div>
          <div className="feat-desc">{tr ? 'INK sistemini keşfet.' : 'Explore the complete INK system.'}</div>
          <span className="feat-link">20 {tr ? 'BÖLÜM' : 'SECTIONS'}</span>
        </Link>
        <Link href="/sozluk" className="feat-card" style={{display:'block'}}>
          <div className="feat-icon">o</div>
          <div className="feat-title">{tr ? 'Kavramlar Sözlüğü' : 'Glossary of Terms'}</div>
          <div className="feat-desc">{tr ? 'INK\'a özgü 57 kavram.' : '57 concepts unique to INK.'}</div>
          <span className="feat-link">57 {tr ? 'KAVRAM' : 'CONCEPTS'}</span>
        </Link>
        <Link href="/pratik" className="feat-card" style={{display:'block'}}>
          <div className="feat-icon">+</div>
          <div className="feat-title">{tr ? 'Pratik Uygulama' : 'Practical Guide'}</div>
          <div className="feat-desc">{tr ? 'Hayatın zor anları.' : 'INK guidance for hard moments.'}</div>
          <span className="feat-link">24 {tr ? 'KONU' : 'TOPICS'}</span>
        </Link>
      </div>

      <div style={{padding:'24px 32px'}}>
        <div className="banner-319">
          <span className="num">319</span>
          <div className="lbl">{tr ? 'INK de bizim kitabımız da tam 319 sayfadır.' : 'Both books are exactly 319 pages. Coincidence?'}</div>
        </div>
      </div>

      <Footer lang={lang} />
    </>
  )
}
