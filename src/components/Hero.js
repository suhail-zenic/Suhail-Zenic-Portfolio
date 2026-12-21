import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, FiRotateCcw, FiCheck, FiCode } from 'react-icons/fi';
import { scrollToId, startProject } from './utils';

const ease = [0.22, 1, 0.36, 1];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease }
});

/** One word that slides up out of a mask. */
const Word = ({ children, delay, className }) => (
  <span className="word-mask">
    <motion.span
      className={`word ${className || ''}`}
      initial={{ y: '110%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.span>
  </span>
);

/** Small helper so every demo can schedule timers and clean them up. */
const useTimers = () => {
  const timers = useRef([]);
  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  const later = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
  useEffect(() => clear, [clear]);
  return { later, clear };
};

/* ---------- Stack X-ray: one request travelling front to back ---------- */
const LAYERS = [
  { key: 'ui', tag: 'UI', name: 'React + TypeScript', detail: 'Click “Pay” → POST /api/checkout', ms: 0, tone: 'var(--sky)' },
  { key: 'api', tag: 'API', name: 'ASP.NET Core', detail: 'JWT ✓ · validate · tenant scope', ms: 18, tone: 'var(--lilac)' },
  { key: 'db', tag: 'DB', name: 'PostgreSQL', detail: 'INSERT order · commit', ms: 4, tone: 'var(--mint)' },
  { key: 'pay', tag: 'PAY', name: 'Stripe', detail: 'PaymentIntent succeeded', ms: 212, tone: 'var(--sun)' },
  { key: 'hook', tag: 'HOOK', name: 'Webhook → UI', detail: 'Signature ✓ · UI updates live', ms: 41, tone: 'var(--coral)' }
];
const PLATES = LAYERS.slice(0, 4);
const STEP_AT = [0, 700, 1300, 1900, 2700];
const DONE_AT = 3400;
const LOOP_MS = 7000;
const DOTS = 19;

const PlateArt = ({ kind, step }) => {
  if (kind === 'ui') {
    const paid = step >= 4;
    return (
      <div className="pa pa-ui">
        <i className="pa-bar" />
        <i className="pa-bar pa-bar--s" />
        <b className="pa-price">$129.00</b>
        <span className={`pa-btn ${paid ? 'is-paid' : ''} ${step === 0 ? 'is-press' : ''}`}>{paid ? 'Paid ✓' : 'Pay'}</span>
      </div>
    );
  }
  if (kind === 'api') {
    return (
      <div className="pa pa-api mono">
        <span>
          <em>POST</em> /api/checkout
        </span>
        <span>auth: JWT ✓</span>
        <span className={step >= 1 ? 'is-on' : ''}>{step >= 1 ? '→ 201 Created' : '…'}</span>
      </div>
    );
  }
  if (kind === 'db') {
    return (
      <div className="pa pa-db">
        {[0, 1, 2].map((r) => (
          <span key={r} className="pa-row">
            <i />
            <i />
            <i />
          </span>
        ))}
        <span className={`pa-row pa-row--new ${step >= 2 ? 'is-on' : ''}`}>
          <i />
          <i />
          <i />
        </span>
      </div>
    );
  }
  return (
    <div className="pa pa-pay">
      <span className="pa-chip" />
      <span className="mono">•••• 4242</span>
      <span className={`mono pa-status ${step >= 3 ? 'is-on' : ''}`}>{step >= 3 ? 'succeeded' : 'pending'}</span>
    </div>
  );
};

const Xray = () => {
  const { later, clear } = useTimers();
  const [step, setStep] = useState(-1); // -1 idle · 0..4 travelling · 5 done
  const [cycle, setCycle] = useState(0);
  const [open, setOpen] = useState(false);
  const stageRef = useRef(null);
  const tiltFrame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(tiltFrame.current), []);

  const run = useCallback(() => {
    clear();
    STEP_AT.forEach((t, i) => later(() => setStep(i), t));
    later(() => setStep(5), DONE_AT);
  }, [clear, later]);

  useEffect(() => {
    const first = setTimeout(run, cycle === 0 ? 1000 : 0);
    const loop = setInterval(run, LOOP_MS);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [cycle, run]);

  const onMove = (e) => {
    const { clientX, clientY } = e;
    cancelAnimationFrame(tiltFrame.current);
    tiltFrame.current = requestAnimationFrame(() => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (clientX - r.left) / r.width - 0.5;
      const dy = (clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rz', `${-38 + dx * 22}deg`);
      el.style.setProperty('--rx', `${56 - dy * 14}deg`);
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(tiltFrame.current);
    setOpen(false);
    const el = stageRef.current;
    if (!el) return;
    el.style.removeProperty('--rz');
    el.style.removeProperty('--rx');
  };

  const gap = open ? 92 : 68;
  const level = step >= 4 ? 0 : Math.max(step, 0);
  const packetZ = (PLATES.length - 1 - level) * gap + 8;
  const travelling = step >= 0 && step <= 4;
  const total = step < 0 ? 0 : LAYERS.slice(0, Math.min(step, 4) + 1).reduce((a, l) => a + l.ms, 0);

  return (
    <div className="xray">
      <div className="xray__top">
        <span className="browser__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="mono xray__title">x-ray · one request, front to back</span>
        <span className="mono xray__live">
          <span className="pulse-dot" /> live
        </span>
      </div>

      <div className="xray__body">
        <div
          className="xray__stage"
          ref={stageRef}
          onPointerMove={onMove}
          onPointerEnter={() => setOpen(true)}
          onPointerLeave={onLeave}
          aria-hidden
        >
          <div className="xray__scene" style={{ '--gap': `${gap}px` }}>
            {PLATES.map((l, i) => {
              const hit = step === i || (i === 0 && step === 4);
              const done = step > i && step <= 5;
              return (
                <div
                  key={l.key}
                  className={`plate ${hit ? 'is-hit' : ''} ${done ? 'is-done' : ''}`}
                  style={{ '--i': PLATES.length - 1 - i, '--tone': l.tone }}
                >
                  <span className="plate__tag mono">{l.tag}</span>
                  <PlateArt kind={l.key} step={step} />
                </div>
              );
            })}
            {Array.from({ length: DOTS }, (_, k) => (
              <span key={k} className="xray__dot" style={{ '--k': k }} />
            ))}
            <motion.span
              className={`packet ${step >= 4 ? 'packet--back' : ''}`}
              initial={false}
              animate={{ z: packetZ, opacity: travelling ? 1 : 0 }}
              transition={{ duration: step === 4 ? 0.7 : 0.45, ease }}
            />
          </div>
        </div>

        <ol className="xray__legend">
          {LAYERS.map((l, i) => {
            const state = step === i ? 'active' : step > i ? 'done' : 'idle';
            return (
              <li key={l.key} className={`xl is-${state}`} style={{ '--tone': l.tone }}>
                <span className="xl__dot" aria-hidden>
                  {state === 'done' ? <FiCheck /> : null}
                </span>
                <span className="xl__text">
                  <b>{l.name}</b>
                  <small>{l.detail}</small>
                </span>
                <span className="xl__ms mono">{state === 'idle' ? '' : `+${l.ms}ms`}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="lab__foot xray__foot">
        <span className="lab__result">
          {step >= 5 ? (
            <>
              Round trip <b>{total}ms</b> · 4 layers, one developer
            </>
          ) : step >= 0 ? (
            <>
              Tracing request… <b>{total}ms</b>
            </>
          ) : (
            'Watch a payment travel through the stack.'
          )}
        </span>
        <button
          type="button"
          className="lab__btn"
          disabled={travelling}
          onClick={() => {
            clear();
            setStep(-1);
            setCycle((c) => c + 1);
          }}
        >
          {step >= 5 ? <FiRotateCcw /> : <FiPlay />} {step >= 5 ? 'Send again' : 'Send request'}
        </button>
      </div>
    </div>
  );
};

const Hero = () => {
  const ref = useRef(null);
  const spotRef = useRef(null);
  const frame = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // At most one spotlight update per frame, moved with transform so nothing repaints.
  const onMove = (e) => {
    pointer.current = { x: e.clientX, y: e.clientY };
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const el = ref.current;
      const spot = spotRef.current;
      if (!el || !spot) return;
      const r = el.getBoundingClientRect();
      const x = pointer.current.x - r.left - r.width * 0.75;
      const y = pointer.current.y - r.top - r.height * 0.35;
      spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  return (
    <section id="home" className="hero" ref={ref} onPointerMove={onMove}>
      <div className="hero__grid-bg" aria-hidden />
      <div className="hero__spot" ref={spotRef} aria-hidden />
      <div className="hero__glow" aria-hidden />

      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.span className="pill pill--status" {...fade(0)}>
            <span className="pulse-dot" /> Full Stack Developer
            <span className="pill__extra"> · Kochi, India · Open to work</span>
          </motion.span>

          <h1 className="hero__title">
            <Word delay={0.1}>I</Word> <Word delay={0.16}>build</Word> <Word delay={0.22}>software</Word>{' '}
            <Word delay={0.28}>that</Word> <Word delay={0.34}>works</Word>{' '}
            <span className="hero__love">
              <Word delay={0.42} className="serif-accent">
                front
              </Word>
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden>
                <motion.path
                  d="M3 14 C 50 4, 120 4, 197 12"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 1.1, ease: 'easeInOut' }}
                />
              </svg>
            </span>{' '}
            <Word delay={0.5}>to</Word> <Word delay={0.56} className="serif-accent hero__back">
              back.
            </Word>
          </h1>

          <motion.p className="hero__lede" {...fade(0.5)}>
            Hi, I&apos;m <strong>Suhail Majeed</strong>, a Full Stack Developer with 4+ years of experience. I build
            React &amp; TypeScript front ends, secure <strong>.NET</strong> back ends on PostgreSQL, multi-tenant SaaS
            with Stripe, and the APIs, webhooks and integrations that hold it all together.
          </motion.p>

          <motion.div className="hero__ctas" {...fade(0.6)}>
            <button type="button" className="btn btn--accent btn--lg" onClick={() => startProject()}>
              Hire me <FiArrowRight />
            </button>
            <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollToId('#portfolio')}>
              See projects
            </button>
          </motion.div>

          <motion.ul className="hero__proof" {...fade(0.7)}>
            <li>
              <strong>4+ yrs</strong>
              <span>building for the web</span>
            </li>
            <li>
              <strong>50+</strong>
              <span>client stores integrated</span>
            </li>
            <li>
              <strong>77</strong>
              <span>automated tests shipped</span>
            </li>
          </motion.ul>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 50, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
        >
          <div className="spinner-badge" aria-hidden>
            <svg viewBox="0 0 100 100" className="spinner-badge__ring">
              <defs>
                <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text>
                <textPath href="#badge-circle" textLength="236">
                  FULL STACK DEVELOPER • OPEN TO WORK •
                </textPath>
              </text>
            </svg>
            <FiCode className="spinner-badge__icon" />
          </div>

          <Xray />

          <p className="hero__hint mono">
            <span className="hero__hint-arrow" aria-hidden>
              ↑
            </span>
            Hover the stack to pull it apart. I build every layer.
          </p>
        </motion.div>
      </div>

      <button type="button" className="hero__scroll" onClick={() => scrollToId('#manifesto')} aria-label="Scroll down">
        <span />
      </button>
    </section>
  );
};

export default Hero;
