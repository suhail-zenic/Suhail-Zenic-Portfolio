import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiRepeat, FiBox, FiTruck, FiTrendingUp, FiUsers, FiPlus, FiCheck } from 'react-icons/fi';
import { SectionHeader, reveal, addToProject, removeFromProject, useProject } from './utils';

const SERVICES = [
  {
    icon: FiLayout,
    title: 'Full-stack web apps',
    tag: 'Most popular',
    description:
      'From idea to deployed product: a React & TypeScript front end, a .NET API and a PostgreSQL database, built to grow.',
    features: ['React & TypeScript UI', 'ASP.NET Core Web API', 'PostgreSQL + EF Core', 'Auth with JWT / OAuth', 'Responsive & accessible', 'Docker & CI/CD'],
    tone: 'lime'
  },
  {
    icon: FiBox,
    title: 'SaaS products',
    description:
      'Multi-tenant platforms with subscriptions and payments, where each customer’s data stays isolated and safe.',
    features: ['Multi-tenant architecture', 'Stripe Checkout & billing', 'Tenant isolation', 'Rate limiting', 'Analytics dashboards', 'Automated tests'],
    tone: 'coral'
  },
  {
    icon: FiRepeat,
    title: 'APIs & backend',
    description:
      'Clean, documented REST and GraphQL APIs with background jobs and real-time updates that stay correct under load.',
    features: ['REST & GraphQL design', 'Clean Architecture + CQRS', 'Background services', 'Real-time with SignalR', 'Transactional outbox', 'xUnit + Testcontainers'],
    tone: 'sky'
  },
  {
    icon: FiTruck,
    title: 'Integrations & automation',
    description:
      'Payment gateways, shipping providers and third-party apps talking to each other through reliable webhooks.',
    features: ['Payment gateway integration', 'Shipping provider APIs', 'Idempotent webhooks', 'Order & inventory sync', 'Workflow automation', 'Error handling & retries'],
    tone: 'sun'
  },
  {
    icon: FiUsers,
    title: 'E-commerce & Shopify',
    description:
      'Custom features and integrations on Shopify & Shopify Plus, built on the Admin REST & GraphQL APIs.',
    features: ['Shopify Admin API apps', 'Orders, products & customers sync', 'Metafields & Shopify Flow', 'Custom storefront features', 'Third-party app integration', 'Live issue fixes'],
    tone: 'lilac'
  },
  {
    icon: FiTrendingUp,
    title: 'Performance & SEO',
    description:
      'Faster pages, better Core Web Vitals and cleaner markup that search engines and real users both reward.',
    features: ['Core Web Vitals audit', 'Front-end optimisation', 'Technical SEO', 'Accessibility (WCAG)', 'Cross-browser fixes', 'Debugging & troubleshooting'],
    tone: 'mint'
  }
];

const Services = () => {
  const project = useProject();

  return (
    <section id="services" className="section section--tint">
      <div className="container">
        <SectionHeader eyebrow="Services" title="Pick what you need." accent="I'll handle the rest." align="center">
          Build your project like a shopping cart. <strong>Add to project</strong> drops them in your cart, and
          they&apos;re pre-filled in the contact form.
        </SectionHeader>

        <div className="services">
          {SERVICES.map((s, i) => {
            const added = project.includes(s.title);
            return (
              <motion.article
                key={s.title}
                className={`card glow service service--${s.tone} ${added ? 'is-added' : ''}`}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
              >
                <div className="service__top">
                  <span className="service__icon">
                    <s.icon />
                  </span>
                  <span className="service__num mono">{String(i + 1).padStart(2, '0')}</span>
                  {s.tag && <span className="badge">{s.tag}</span>}
                </div>
                <h3>{s.title}</h3>
                <p className="service__desc">{s.description}</p>
                <ul className="service__list">
                  {s.features.map((f) => (
                    <li key={f}>
                      <FiCheck aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`service__add ${added ? 'is-added' : ''}`}
                  aria-pressed={added}
                  onClick={() => (added ? removeFromProject(s.title) : addToProject(s.title))}
                >
                  {added ? (
                    <>
                      <FiCheck aria-hidden /> In your project <span className="service__undo">Remove</span>
                    </>
                  ) : (
                    <>
                      <FiPlus aria-hidden /> Add to project
                    </>
                  )}
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
