'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Ruler } from 'lucide-react';

const sizes = [
  { eu: 'EU 39', cm: 24.5 }, { eu: 'EU 40', cm: 25 }, { eu: 'EU 41', cm: 26 },
  { eu: 'EU 42', cm: 26.5 }, { eu: 'EU 43', cm: 27.5 }, { eu: 'EU 44', cm: 28 }, { eu: 'EU 45', cm: 29 },
];

export default function SizeGuideExperience() {
  const [length, setLength] = useState('');
  const recommendation = useMemo(() => {
    const value = Number(length);
    if (!length || !Number.isFinite(value) || value < 20 || value > 34) return null;
    return sizes.reduce((closest, item) => Math.abs(item.cm - value) < Math.abs(closest.cm - value) ? item : closest, sizes[0]);
  }, [length]);

  return <>
    <section className="size-guide-hero">
      <div><span className="eyebrow">KICKS AND CO. / FIT REFERENCE 001</span><h1>FIND YOUR<br /><em>RIGHT FIT.</em></h1><p>Use this general reference to begin. Then check the sizing guidance for the exact brand and model before choosing your pair.</p><div className="size-guide-hero-meta"><span><Ruler /> MEASURE BOTH FEET</span><span>EU / FOOT LENGTH IN CM</span></div></div>
      <div className="size-guide-visual"><div className="size-guide-measure-line" /><div className="size-guide-foot-shape"><span>FOOT LENGTH</span></div><b>01 / MEASURE</b><small>HEEL TO LONGEST TOE</small></div>
    </section>

    <section className="size-guide-tool">
      <div className="size-guide-tool-copy"><span className="eyebrow">A STARTING POINT / NOT A GUARANTEE</span><h2>YOUR FOOT.<br /><em>YOUR REFERENCE.</em></h2><p>Measure from the back of your heel to the tip of your longest toe. Enter the longer measurement below for an approximate EU reference.</p></div>
      <div className="size-guide-calculator"><label htmlFor="foot-length">FOOT LENGTH (CM)</label><div><input id="foot-length" type="number" inputMode="decimal" min="20" max="34" step="0.1" value={length} onChange={(event) => setLength(event.target.value)} placeholder="e.g. 26.5" /><span>CM</span></div>{recommendation ? <div className="size-guide-result" aria-live="polite"><small>NEAREST GENERAL REFERENCE</small><strong>{recommendation.eu}</strong><span>{recommendation.cm.toFixed(1)} CM</span></div> : <p>Enter a measurement between 20 and 34 cm to see the nearest reference size.</p>}<small className="size-guide-disclaimer">This is an approximate guide only. Brand and model sizing can differ.</small></div>
    </section>

    <section className="size-guide-table-section"><div className="size-guide-table-heading"><div><span className="eyebrow">THE REFERENCE / 007 POINTS</span><h2>EU SIZE <em>CHART.</em></h2></div><span>FOOT LENGTH / CM</span></div><div className="size-guide-table">{sizes.map((item, index) => <div key={item.eu}><small>0{index + 1}</small><strong>{item.eu}</strong><span>{item.cm.toFixed(1)} cm</span><i>REFERENCE ONLY</i></div>)}</div></section>

    <section className="size-guide-steps"><div><span className="eyebrow">HOW TO MEASURE / 03 STEPS</span><h2>GET THE<br /><em>MEASUREMENT.</em></h2></div><ol><li><b>01 / SET UP</b><p>Place a sheet of paper against a wall on a hard, level floor. Stand with your heel lightly touching the wall.</p></li><li><b>02 / MARK</b><p>Mark the tip of your longest toe. Keep your weight evenly distributed while measuring.</p></li><li><b>03 / COMPARE</b><p>Measure from the wall to the mark. Repeat for both feet and use the longer measurement as your starting point.</p></li></ol></section>

    <section className="size-guide-fit-notes"><span className="eyebrow">BEFORE YOU CHOOSE</span><h2>FIT IS MORE<br /><em>THAN A NUMBER.</em></h2><div><article><b>BRAND DIFFERENCES</b><p>EU sizing is not perfectly consistent across manufacturers. Always compare the measurement with the brand’s current chart.</p></article><article><b>MODEL DIFFERENCES</b><p>Different silhouettes from the same brand can fit differently. Check model-specific guidance when it is available.</p></article><article><b>PERSONAL PREFERENCE</b><p>Foot width, socks and preferred room at the toe can affect the size that feels right.</p></article></div><Link href="/shop" className="button button-dark">BACK TO THE ROTATION <ArrowUpRight /></Link></section>
  </>;
}
