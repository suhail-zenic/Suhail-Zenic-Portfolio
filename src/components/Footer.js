import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { scrollToId } from './utils';
import { SOCIALS } from './Contact';

const LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#portfolio' },
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'Notes', href: '#blog' },
  { name: 'Contact', href: '#contact' }
];

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__top">
        <p className="footer__pitch">
          Suhail Majeed is a Full Stack Developer from Kochi, India, building React &amp; TypeScript front ends, .NET
          back ends, SaaS products, APIs and integrations for clients worldwide.
        </p>
        <nav className="footer__links" aria-label="Footer">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(l.href);
              }}
            >
              {l.name}
            </a>
          ))}
        </nav>
        <div className="socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social">
              <s.icon />
            </a>
          ))}
        </div>
      </div>

      <div className="footer__word" aria-hidden>
        <span>Suhail</span> <em className="serif-accent">Majeed</em>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Suhail Majeed. Built with React, care and a lot of coffee.</span>
        <button type="button" className="link-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <FiArrowUp />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
