import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiDownload, FiZap, FiPlay, FiRotateCcw, FiCheck, FiX, FiCode } from 'react-icons/fi';
import { scrollToId, startProject } from './utils';

export const CV_URL = '/Suhail_Majeed_CV.pdf';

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

/* ---------- Demo 1: QueueLess race test ---------- */
const SLOTS = ['09:30', '10:00', '10:30', '11:00'];
const TARGET = '10:30';

const RaceTest = ({ autoRun, onTouch }) => {
  const { later, clear } = useTimers();
  const [phase, setPhase] = useState('idle'); // idle | running | done
  const [logs, setLogs] = useState([]);

  const fire = useCallback(() => {
    clear();
    setLogs([]);
    setPhase('running');
    const winner = Math.floor(Math.random() * 10);
    const order = Array.from({ length: 10 }, (_, i) => i).sort(() => Math.random() - 0.5);
    order.forEach((req, i) => {
      later(() => {
        setLogs((l) => [...l, { id: req + 1, ok: req === winner }]);
      }, 160 + i * 120);
    });
    later(() => setPhase('done'), 160 + 10 * 120 + 200);
  }, [clear, later]);

  useEffect(() => {
    if (!autoRun) return undefined;
    const t = setTimeout(fire, 700);
    return () => clearTimeout(t);
  }, [autoRun, fire]);

  const booked = phase === 'done';

  return (
    <div className="lab__pane">
      <div className="lab__head">
        <span className="lab__method">POST</span>
        <span className="mono">/api/tenants/glow-salon/bookings</span>
      </div>

      <div className="slots">
        {SLOTS.map((s) => (
          <span key={s} className={`slot ${s === TARGET ? 'slot--target' : ''} ${s === TARGET && booked ? 'is-booked' : ''}`}>
            <b>{s}</b>
            <small>{s === TARGET ? (booked ? 'Booked ✓' : '10 clients want this') : 'Free'}</small>
          </span>
        ))}
      </div>

      <div className="logs" aria-live="polite">
        {logs.length === 0 && <span className="logs__empty">Waiting for requests…</span>}
        <AnimatePresence initial={false}>
          {logs.map((l) => (
            <motion.div
              key={l.id}
              className={`log ${l.ok ? 'log--ok' : 'log--err'}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span className="log__icon">{l.ok ? <FiCheck /> : <FiX />}</span>
              <span className="log__req">req #{String(l.id).padStart(2, '0')}</span>
              <span className="log__status">{l.ok ? '201 Created' : '409 Conflict'}</span>
              <span className="log__note">{l.ok ? 'slot reserved' : 'exclusion constraint'}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="lab__foot">
        <span className="lab__result">
          {phase === 'done' ? (
            <>
              <b>1</b> succeeded · <b>9</b> rejected by PostgreSQL
            </>
          ) : phase === 'running' ? (
            'Firing 10 concurrent requests…'
          ) : (
            'Can two people book the same slot?'
          )}
        </span>
        <button
          type="button"
          className="lab__btn"
          disabled={phase === 'running'}
          onClick={() => {
            onTouch();
            fire();
          }}
        >
          {phase === 'done' ? <FiRotateCcw /> : <FiZap />} {phase === 'done' ? 'Run again' : 'Fire 10 requests'}
        </button>
      </div>
    </div>
  );
};

/* ---------- Demo 2: FlowForge workflow run ---------- */
const NODES = [
  { type: 'Trigger', label: 'Stripe webhook received' },
  { type: 'Code', label: 'Verify signature & dedupe' },
  { type: 'Branch', label: 'Amount > $100?', extra: 'true →' },
  { type: 'HTTP', label: 'Notify team on Slack' },
  { type: 'Email', label: 'Send receipt to customer' }
];

const FlowRun = ({ autoRun, onTouch }) => {
  const { later, clear } = useTimers();
  const [step, setStep] = useState(-1); // index of running node; NODES.length = finished
  const [runId, setRunId] = useState(2041);

  const run = useCallback(() => {
    clear();
    setStep(0);
    setRunId((r) => r + 1);
    NODES.forEach((_, i) => later(() => setStep(i + 1), 520 * (i + 1)));
  }, [clear, later]);

  useEffect(() => {
    if (!autoRun) return undefined;
    const t = setTimeout(run, 600);
    return () => clearTimeout(t);
  }, [autoRun, run]);

  const finished = step >= NODES.length;
  const running = step >= 0 && !finished;

  return (
    <div className="lab__pane">
      <div className="lab__head">
        <span className="lab__method lab__method--live">LIVE</span>
        <span className="mono">SignalR · /hubs/runs · run #{runId}</span>
      </div>

      <ol className="flow">
        {NODES.map((n, i) => {
          const state = step > i ? 'done' : step === i ? 'running' : 'idle';
          return (
            <li key={n.label} className={`flow__node is-${state}`}>
              <span className="flow__dot" aria-hidden>
                {state === 'done' ? <FiCheck /> : null}
              </span>
              <span className="flow__type mono">{n.type}</span>
              <span className="flow__label">{n.label}</span>
              {n.extra && state === 'done' && <span className="flow__extra mono">{n.extra}</span>}
            </li>
          );
        })}
      </ol>

      <div className="lab__foot">
        <span className="lab__result">
          {finished ? (
            <>
              Run completed in <b>2.6s</b> · survives restarts
            </>
          ) : running ? (
            'Streaming node progress…'
          ) : (
            'A workflow engine you can watch.'
          )}
        </span>
        <button
          type="button"
          className="lab__btn"
          disabled={running}
          onClick={() => {
            onTouch();
            run();
          }}
        >
          {finished ? <FiRotateCcw /> : <FiPlay />} {finished ? 'Run again' : 'Run workflow'}
        </button>
      </div>
    </div>
  );
};

const TABS = [
  { key: 'race', app: 'queueless', file: 'race-test', Comp: RaceTest },
  { key: 'flow', app: 'flowforge', file: 'live-run', Comp: FlowRun }
];

const Lab = () => {
  const [tab, setTab] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return undefined;
    const t = setInterval(() => setTab((i) => (i + 1) % TABS.length), 7000);
    return () => clearInterval(t);
  }, [touched]);

  const Active = TABS[tab].Comp;

  return (
    <div className="lab">
      <div className="lab__top">
        <span className="browser__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <div className="lab__tabs" role="tablist" aria-label="Live demos">
          {TABS.map((t, i) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={`lab__tab ${tab === i ? 'is-active' : ''}`}
              onClick={() => {
                setTab(i);
                setTouched(true);
              }}
            >
              <span>{t.app}</span>
              <span className="lab__tab-file">/{t.file}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="lab__body">
        <Active key={TABS[tab].key} autoRun onTouch={() => setTouched(true)} />
      </div>
    </div>
  );
};

const Hero = () => {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section id="home" className="hero" ref={ref} onPointerMove={onMove}>
      <div className="hero__grid-bg" aria-hidden />
      <div className="hero__spot" aria-hidden />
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
            Hi, I&apos;m <strong>Suhail Majeed</strong>, a Full Stack Developer with 3+ years of experience. I build
            React &amp; TypeScript front ends, secure <strong>.NET</strong> back ends on PostgreSQL, multi-tenant SaaS
            with Stripe, and the APIs, webhooks and integrations that hold it all together.
          </motion.p>

          <motion.div className="hero__ctas" {...fade(0.6)}>
            <button type="button" className="btn btn--accent btn--lg" onClick={() => startProject()}>
              Hire me <FiArrowRight />
            </button>
            <a className="btn btn--ghost btn--lg" href={CV_URL} target="_blank" rel="noopener noreferrer">
              <FiDownload /> Download CV
            </a>
            <button type="button" className="btn btn--text btn--lg" onClick={() => scrollToId('#portfolio')}>
              See projects
            </button>
          </motion.div>

          <motion.ul className="hero__proof" {...fade(0.7)}>
            <li>
              <strong>3+ yrs</strong>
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

          <Lab />

          <p className="hero__hint mono">
            <span className="hero__hint-arrow" aria-hidden>
              ↑
            </span>
            Click around. Real patterns from my own projects.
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
