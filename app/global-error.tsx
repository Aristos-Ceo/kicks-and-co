'use client';
import './globals.css';
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <html lang="en"><body><main className="not-found error-state"><span className="eyebrow">KICKS AND CO. / SYSTEM ERROR</span><h1>BACK TO<br/><em>THE ROTATION.</em></h1><p>The page could not be rendered. Please try again.</p><button className="button button-dark" onClick={() => reset()}>RELOAD EXPERIENCE ↗</button></main></body></html>;
}
