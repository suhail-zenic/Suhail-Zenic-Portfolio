import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TEXT =
  "Good software isn't just the screen you see. It's the *double booking that can't happen,* the webhook that runs exactly once, and the job that survives a restart. I build both halves: front ends people enjoy and back ends that hold up.";

const WORDS = TEXT.split(' ');

const ScrollWord = ({ children, progress, range, accent }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span className={`manifesto__word ${accent ? 'is-accent' : ''}`} style={{ opacity }}>
      {children}{' '}
    </motion.span>
  );
};

const Manifesto = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });

  let inAccent = false;

  return (
    <section id="manifesto" className="manifesto" ref={ref}>
      <div className="container">
        <span className="eyebrow">The short version</span>
        <p className="manifesto__text">
          {WORDS.map((raw, i) => {
            const starts = raw.startsWith('*');
            const ends = raw.endsWith('*');
            if (starts) inAccent = true;
            const accent = inAccent;
            if (ends) inAccent = false;
            const word = raw.replace(/\*/g, '');
            const start = i / WORDS.length;
            return (
              <ScrollWord key={i} progress={scrollYProgress} range={[start, start + 1 / WORDS.length]} accent={accent}>
                {word}
              </ScrollWord>
            );
          })}
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
