import {Head, Html, Main, NextScript} from 'next/document';

import {THEME_COLOR_DARK, themeBootScript} from '../hooks/theme';

export default function Document() {
  return (
    <Html className="scroll-smooth" lang="en" suppressHydrationWarning>
      <Head>
        <script dangerouslySetInnerHTML={{__html: themeBootScript}} />
        <meta charSet="utf-8" />
        <meta content="notranslate" name="google" />
        <meta content={THEME_COLOR_DARK} name="theme-color" />
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="anonymous" href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="bg-page text-fg">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
