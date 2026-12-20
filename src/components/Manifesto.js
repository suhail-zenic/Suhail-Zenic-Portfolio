import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TEXT =
  "Good software isn't just the screen you see. It's the *double booking that can't happen,* the webhook that runs exactly once, and the job that survives a restart. I build both halves: front ends people enjoy and back ends that hold up.";

/** Parse once: words wrapped in *asterisks* get the accent style. */
const WORDS = (() => {
  let inAccent = false;
  return TEXT.split(' ').map((raw) => {
    if (raw.startsWith('*')) inAccent = true;
    const accent = inAccent;
    if (raw.endsWith('*')) inAccent = false;
    return { word: raw.replace(/\*/g, ''), accent };
  });
})();

const STEP = 0.07; // seconds between words lighting up

const Manifesto = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-25% 0px' });

  return (
    <section id="manifesto" className="manifesto" ref={ref}>
      <div className="container">
        <span className="eyebrow">The short version</span>
        <p className="manifesto__text">
          {WORDS.map(({ word, accent }, i) => (
            <motion.span
              key={i}
              className={`manifesto__word ${accent ? 'is-accent' : ''}`}
              initial={{ opacity: 0.14 }}
              animate={{ opacity: inView ? 1 : 0.14 }}
              transition={{ duration: 0.4, delay: inView ? i * STEP : 0, ease: 'easeOut' }}
            >
              {word}{' '}
            </motion.span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
