import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiShoppingBag, FiMonitor, FiSmartphone, FiRefreshCw, FiCheck, FiPlus } from 'react-icons/fi';
import { FaShopify } from 'react-icons/fa';
import { scrollToId, startProject } from './utils';

const PRESETS = [
  { key: 'volt', label: 'Volt', bg: '#101209', surface: '#1b1e14', text: '#f3f1ea', accent: '#d4ff3a', accentInk: '#141a00' },
  { key: 'blush', label: 'Blush', bg: '#fbeee8', surface: '#ffffff', text: '#2a1712', accent: '#ff5a36', accentInk: '#ffffff' },
  { key: 'ocean', label: 'Ocean', bg: '#e8f0fb', surface: '#ffffff', text: '#0c1a2b', accent: '#2563eb', accentInk: '#ffffff' },
  { key: 'sand', label: 'Forest', bg: '#f3ead8', surface: '#fffaf0', text: '#2b2418', accent: '#0f3d2e', accentInk: '#e9f5c9' }
];

const HEADLINES = ['New season. New drop.', 'Made to be worn every day.', 'Small batch. Big love.'];

const PRODUCTS = [
  { name: 'Linen overshirt', price: '$68', shape: 'a' },
  { name: 'Canvas tote', price: '$24', shape: 'b' },
  { name: 'Clay mug', price: '$18', shape: 'c' },
  { name: 'Silk scarf', price: '$42', shape: 'd' }
];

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

const ThemeEditor = () => {
  const [preset, setPreset] = useState(0);
  const [headline, setHeadline] = useState(0);
  const [device, setDevice] = useState('desktop');
  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState(null);
  const [saved, setSaved] = useState(true);
  const [touched, setTouched] = useState(false);
  const toastTimer = useRef();
  const saveTimer = useRef();

  const markChanged = () => {
    setTouched(true);
    setSaved(false);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaved(true), 1100);
  };

  const sell = useCallback((product) => {
    setCart((c) => c + 1);
    setToast({ id: Date.now(), product });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  // Until the visitor touches anything, the demo plays itself.
  useEffect(() => {
    if (touched) return undefined;
    const t = setInterval(() => {
      setPreset((p) => (p + 1) % PRESETS.length);
      setHeadline((h) => (h + 1) % HEADLINES.length);
    }, 3600);
    return () => clearInterval(t);
  }, [touched]);

  useEffect(() => {
    if (touched) return undefined;
    const t = setInterval(() => sell(PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)].name), 5200);
    return () => clearInterval(t);
  }, [touched, sell]);

  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
      clearTimeout(saveTimer.current);
    },
    []
  );

  const p = PRESETS[preset];
  const vars = {
    '--s-bg': p.bg,
    '--s-surface': p.surface,
    '--s-text': p.text,
    '--s-accent': p.accent,
    '--s-accent-ink': p.accentInk
  };
  const shown = device === 'mobile' ? PRODUCTS : PRODUCTS.slice(0, 3);

  return (
    <div className="editor">
      <div className="editor__top">
        <span className="browser__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="editor__title">
          <FaShopify aria-hidden /> Customize <span className="editor__sep">/</span> atelier
        </span>
        <span className={`editor__save ${saved ? 'is-saved' : ''}`} aria-live="polite">
          {saved ? (
            <>
              <FiCheck aria-hidden /> Saved
            </>
          ) : (
            'Saving…'
          )}
        </span>
      </div>

      <div className="editor__body">
        <div className="editor__side">
          <div>
            <p className="editor__label">Colour scheme</p>
            <div className="swatches" role="radiogroup" aria-label="Colour scheme">
              {PRESETS.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  role="radio"
                  aria-checked={preset === i}
                  aria-label={s.label}
                  title={s.label}
                  className={`swatch ${preset === i ? 'is-active' : ''}`}
                  style={{ '--sw-bg': s.bg, '--sw-accent': s.accent }}
                  onClick={() => {
                    setPreset(i);
                    markChanged();
                  }}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="editor__label">Heading</p>
            <button
              type="button"
              className="editor__btn"
              onClick={() => {
                setHeadline((h) => (h + 1) % HEADLINES.length);
                markChanged();
              }}
            >
              <FiRefreshCw aria-hidden /> Rewrite
            </button>
          </div>

          <div>
            <p className="editor__label">Preview</p>
            <div className="seg" role="group" aria-label="Preview device">
              <button
                type="button"
                aria-pressed={device === 'desktop'}
                aria-label="Desktop preview"
                className={device === 'desktop' ? 'is-active' : ''}
                onClick={() => {
                  setDevice('desktop');
                  setTouched(true);
                }}
              >
                <FiMonitor />
              </button>
              <button
                type="button"
                aria-pressed={device === 'mobile'}
                aria-label="Mobile preview"
                className={device === 'mobile' ? 'is-active' : ''}
                onClick={() => {
                  setDevice('mobile');
                  setTouched(true);
                }}
              >
                <FiSmartphone />
              </button>
            </div>
          </div>
        </div>

        <div className="editor__preview">
          <div className={`shop shop--${device}`} style={vars}>
            <div className="shop__nav">
              <span className="shop__logo">atelier</span>
              <span className="shop__links">Shop · Journal · About</span>
              <span className="shop__cart">
                <FiShoppingBag aria-hidden />
                <AnimatePresence initial={false}>
                  {cart > 0 && (
                    <motion.b
                      key={cart}
                      initial={{ scale: 0.4 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                    >
                      {cart > 99 ? '99+' : cart}
                    </motion.b>
                  )}
                </AnimatePresence>
                <span className="sr-only">{cart} items in cart</span>
              </span>
            </div>

            <div className="shop__hero">
              <div>
                <span className="shop__kicker">Spring edit</span>
                <motion.h4
                  key={headline}
                  initial={{ opacity: 0.2, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {HEADLINES[headline]}
                </motion.h4>
                <span className="shop__btn">Shop now</span>
              </div>
              <div className="shop__art" aria-hidden />
            </div>

            <div className="shop__grid">
              {shown.map((prod) => (
                <div key={prod.name} className="shop__card">
                  <div className={`shop__img shop__img--${prod.shape}`} aria-hidden />
                  <div className="shop__row">
                    <span>
                      {prod.name}
                      <small>{prod.price}</small>
                    </span>
                    <button
                      type="button"
                      className="shop__add"
                      aria-label={`Add ${prod.name} to cart`}
                      onClick={() => {
                        setTouched(true);
                        sell(prod.name);
                      }}
                    >
                      <FiPlus />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="toast-wrap" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              className="toast"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.35, ease }}
            >
              <span className="toast__icon">
                <FiShoppingBag />
              </span>
              <span>
                <strong>Ka-ching! New order</strong>
                <small>{toast.product} · just now</small>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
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
            <span className="pulse-dot" /> Freelance Shopify developer
            <span className="pill__extra"> · Available for projects</span>
          </motion.span>

          <h1 className="hero__title">
            <Word delay={0.1}>I</Word> <Word delay={0.16}>build</Word> <Word delay={0.22}>Shopify</Word>{' '}
            <Word delay={0.28}>stores</Word> <Word delay={0.34}>people</Word>{' '}
            <span className="hero__love">
              <Word delay={0.42} className="serif-accent">
                love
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
            <Word delay={0.5}>to</Word> <Word delay={0.56}>buy</Word> <Word delay={0.62}>from.</Word>
          </h1>

          <motion.p className="hero__lede" {...fade(0.5)}>
            Hi, I&apos;m <strong>Suhail Majeed</strong>, an independent Shopify developer. I design and ship Online
            Store 2.0 themes, custom apps, migrations and the integrations your team relies on every day, so your
            store feels fast, looks sharp and just works.
          </motion.p>

          <motion.div className="hero__ctas" {...fade(0.6)}>
            <button type="button" className="btn btn--accent btn--lg" onClick={() => startProject()}>
              Start a project <FiArrowRight />
            </button>
            <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollToId('#portfolio')}>
              See live stores
            </button>
          </motion.div>

          <motion.ul className="hero__proof" {...fade(0.7)}>
            <li>
              <strong>28+</strong>
              <span>stores launched</span>
            </li>
            <li>
              <strong>18</strong>
              <span>merchants &amp; agencies</span>
            </li>
            <li>
              <strong>4+ yrs</strong>
              <span>Shopify only</span>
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
                  SHOPIFY EXPERT • OPEN FOR PROJECTS •
                </textPath>
              </text>
            </svg>
            <FaShopify className="spinner-badge__icon" />
          </div>

          <ThemeEditor />

          <p className="hero__hint mono">
            <span className="hero__hint-arrow" aria-hidden>
              ↑
            </span>
            Go on, customise it. Your team gets an editor this easy.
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
