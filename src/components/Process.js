import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageCircle, FiClipboard, FiCode, FiSend } from 'react-icons/fi';
import { SectionHeader, reveal } from './utils';

const STEPS = [
  {
    icon: FiMessageCircle,
    title: 'Say hello',
    time: 'First email',
    text: 'Tell me what you want to build or what’s broken. I reply personally and tell you up front how soon I can start.'
  },
  {
    icon: FiClipboard,
    title: 'Clear plan',
    time: 'Before any code',
    text: 'You get a plain-English plan: architecture, the stack, milestones, timeline and cost, agreed before work starts.'
  },
  {
    icon: FiCode,
    title: 'Build & test',
    time: 'During the build',
    text: 'Small, reviewable releases on a staging environment, covered by automated tests. You see progress every week.'
  },
  {
    icon: FiSend,
    title: 'Ship & support',
    time: 'After launch',
    text: 'Deployed with Docker and CI/CD, monitored after go-live, and handed over with docs your team can run.'
  }
];

const Process = () => (
  <section id="process" className="section">
    <div className="container">
      <SectionHeader eyebrow="How it works" title="Simple, honest," accent="no surprises">
        Working with a developer shouldn’t feel stressful. Here’s what to expect.
      </SectionHeader>

      <ol className="steps">
        {STEPS.map((s, i) => (
          <motion.li key={s.title} className="step" {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }}>
            <div className="step__num">{String(i + 1).padStart(2, '0')}</div>
            <div className="step__icon">
              <s.icon />
            </div>
            <span className="step__time mono">{s.time}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
