'use client';

import { useEffect, useState } from 'react';
import { Cut } from './campaign/ui';

/** Exactly 3 seconds on screen, then a short fade into the site. Plays once per browser session. */
export const INTRO_DURATION_MS = 3000;
const FADE_MS = 450;
const KEY = 'outform-intro-seen-v2';
const SHOE = '/assets/Products/Jordan/7%20(2).jpg';

export default function IntroLoader() {
  const [phase, setPhase] = useState<'show' | 'fade' | 'gone'>('show');

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch { /* storage unavailable: just play once */ }
    if (seen) { setPhase('gone'); return; }
    try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    document.documentElement.classList.add('of-loading');
    const fade = window.setTimeout(() => setPhase('fade'), INTRO_DURATION_MS);
    const done = window.setTimeout(() => { setPhase('gone'); document.documentElement.classList.remove('of-loading'); }, INTRO_DURATION_MS + FADE_MS);
    return () => { window.clearTimeout(fade); window.clearTimeout(done); document.documentElement.classList.remove('of-loading'); };
  }, []);

  if (phase === 'gone') return null;
  return (
    <div className={`of-loader ${phase === 'fade' ? 'is-leaving' : ''}`} role="status" aria-live="polite" aria-label="Loading Kicks and Co.">
      <p className="of-ld-top">UNLEASH THE BEST</p>
      <span className="of-ld-ghost" aria-hidden="true">SNEAKER</span>
      <div className="of-ld-shards" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <h2 className="of-ld-word" aria-hidden="true"><span>SNEA</span><b>KER</b></h2>
      <div className="of-ld-shoe"><Cut image={SHOE} alt="" priority sizes="(max-width:700px) 80vw, 46vw" /></div>
      <p className="of-ld-new" aria-hidden="true">NEW DEFINITION</p>
      <p className="of-ld-of" aria-hidden="true">OF STYLE</p>
      <span className="of-ld-bar" aria-hidden="true"><i style={{ animationDuration: `${INTRO_DURATION_MS}ms` }} /></span>
      <span className="of-sr">Kicks and Co. is loading</span>
    </div>
  );
}
