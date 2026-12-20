import React from 'react';

const WORDS = [
  'React 19',
  'TypeScript',
  '.NET 10',
  'ASP.NET Core',
  'C#',
  'PostgreSQL',
  'SignalR',
  'REST & GraphQL',
  'Stripe',
  'Docker',
  'CI/CD',
  'Shopify Admin API',
  'Webhooks',
  'Clean Architecture'
];

const Row = ({ hidden }) => (
  <div className="marquee__row" aria-hidden={hidden || undefined}>
    {WORDS.map((w) => (
      <span key={w} className="marquee__item">
        {w}
        <span className="marquee__star">✦</span>
      </span>
    ))}
  </div>
);

const Marquee = () => (
  <div className="marquee" aria-label="Technologies I work with">
    <div className="marquee__track">
      <Row />
      <Row hidden />
    </div>
  </div>
);

export default Marquee;
