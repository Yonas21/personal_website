import 'tailwindcss/tailwind.css';
import '../globalStyles.scss';
// Shared pieces reused from the Systems Lab version (explorer, palette, case visuals, reveal).
import '../styles/lab-base.scss';
import '../styles/lab-explorer.scss';
import '../styles/lab-replay.scss';
import '../styles/lab-evidence.scss';
import '../styles/lab-cases.scss';
import '../styles/lab-leadership.scss';
import '../styles/lab-palette.scss';
import '../styles/lab-motion.scss';
// Homepage design.
import '../styles/studio-base.scss';
import '../styles/studio-hero.scss';
import '../styles/studio-sections.scss';
import '../styles/studio-work.scss';
import '../styles/studio-footer.scss';
// Incident mode.
import '../styles/incident-gate.scss';
import '../styles/incident-hero.scss';
import '../styles/incident-sections.scss';
import '../styles/incident-contact.scss';
import '../styles/incident-resume.scss';

import type {AppProps} from 'next/app';
import {IBM_Plex_Mono, Instrument_Serif, Outfit} from 'next/font/google';
import {memo, useMemo} from 'react';

import {ThemeProvider} from '../hooks/useTheme';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

const instrumentSerif = Instrument_Serif({
  adjustFontFallback: false,
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument',
  weight: '400',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex',
  weight: ['400', '500'],
});

const MyApp = memo(({Component, pageProps}: AppProps): JSX.Element => {
  const fontClassName = useMemo(
    () => `${outfit.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable} font-sans antialiased`,
    [],
  );

  return (
    <ThemeProvider>
      <div className={fontClassName}>
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  );
});

export default MyApp;
