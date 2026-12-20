import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { SectionHeader, reveal } from './utils';

const JOBS = [
  {
    role: 'Full Stack Developer (E-commerce & Integrations)',
    company: 'Dotsel Automation and Ventures',
    dates: 'Apr 2025 – Present',
    current: true,
    points: [
      'Build responsive web apps and dashboards in React and TypeScript, turning Figma designs into reusable, accessible components.',
      'Develop backend services and RESTful APIs with ASP.NET Core and C#, including JWT / OAuth authentication.',
      'Integrate payment gateways, shipping providers and third-party services through REST & GraphQL APIs and webhooks.',
      'Build custom integrations on Shopify Admin APIs that sync orders, products, customers and inventory for 50+ client stores.',
      'Improve performance, Core Web Vitals, SEO and accessibility across client-facing apps.',
      'Work directly with clients from requirements to deployment, delivering production-ready work on deadline.'
    ],
    stack: ['React', 'TypeScript', 'ASP.NET Core', 'C#', 'GraphQL', 'Webhooks']
  },
  {
    role: 'Web Developer (E-commerce & Integrations)',
    company: 'Create My Shop',
    dates: 'Feb 2024 – Mar 2025',
    points: [
      'Developed front-end features and reusable UI components with JavaScript, React, HTML and SCSS.',
      'Integrated Shopify REST & GraphQL APIs with third-party apps and built webhook handlers to automate order and data flows.',
      'Built and consumed REST APIs connecting storefronts with external services and back-office tools.',
      'Optimised apps for performance, SEO, Core Web Vitals and conversion.',
      'Maintained production systems and fixed live issues alongside designers and stakeholders.'
    ],
    stack: ['React', 'JavaScript', 'SCSS', 'Shopify APIs', 'REST']
  }
];

const Experience = () => (
  <section id="experience" className="section">
    <div className="container">
      <SectionHeader eyebrow="Experience" title="Where I've" accent="shipped">
        Building and integrating production systems for real clients, every week.
      </SectionHeader>

      <ol className="timeline">
        {JOBS.map((j, i) => (
          <motion.li
            key={j.company}
            className={`tl ${j.current ? 'tl--current' : ''}`}
            {...reveal}
            transition={{ ...reveal.transition, delay: i * 0.08 }}
          >
            <div className="tl__rail" aria-hidden>
              <span className="tl__dot">
                <FiBriefcase />
              </span>
            </div>
            <div className="tl__when">
              <span className="mono">{j.dates}</span>
              {j.current && <span className="badge">Now</span>}
            </div>
            <article className="card glow tl__card">
              <h3>{j.role}</h3>
              <p className="tl__company">{j.company}</p>
              <ul className="tl__points">
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="tags">
                {j.stack.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </motion.li>
        ))}

        <motion.li className="tl tl--edu" {...reveal}>
          <div className="tl__rail" aria-hidden>
            <span className="tl__dot">
              <FiBookOpen />
            </span>
          </div>
          <div className="tl__when">
            <span className="mono">2019 – 2023</span>
          </div>
          <article className="card tl__card">
            <h3>Bachelor of Business Administration (BBA)</h3>
            <p className="tl__company">M.E.S College</p>
          </article>
        </motion.li>
      </ol>
    </div>
  </section>
);

export default Experience;
