import '../styles/globals.css'
import Seo from '../components/Seo'
import useLang from '../components/useLang'
export default function App({ Component, pageProps }) {
  const [lang] = useLang()
  return (
    <>
      <Seo lang={lang} seo={pageProps.seo} />
      <Component {...pageProps} />
    </>
  )
}
