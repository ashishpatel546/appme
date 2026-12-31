import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Scroll reveals start hidden; without JavaScript nothing would show them */}
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <meta name="theme-color" content="#0B1220" />
      </Head>
      <body className="bg-surface text-ink">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
