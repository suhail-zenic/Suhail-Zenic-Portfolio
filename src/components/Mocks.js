import React from 'react';

/* Illustrated product previews for the featured projects.
   Drawn in code so they never depend on a sleeping demo server. */

const STAFF = ['Aisha', 'Rahul', 'Meera'];
const HOURS = ['09:00', '10:00', '11:00', '12:00', '13:00'];
const APPTS = [
  { col: 1, start: 1, span: 2, label: 'Haircut', who: 'Priya', tone: 'a' },
  { col: 1, start: 4, span: 3, label: 'Colour', who: 'Sana', tone: 'b' },
  { col: 2, start: 2, span: 2, label: 'Beard trim', who: 'Arjun', tone: 'c' },
  { col: 2, start: 5, span: 2, label: 'Facial', who: 'Neha', tone: 'a' },
  { col: 3, start: 1, span: 3, label: 'Consult', who: 'Dr. Rao', tone: 'c' },
  { col: 3, start: 6, span: 2, label: 'Massage', who: 'Kiran', tone: 'b' }
];

export const QueueLessMock = () => (
  <div className="mock mock--ql" aria-hidden>
    <aside className="mock__side">
      <span className="mock__logo">
        <i /> QueueLess
      </span>
      {['Dashboard', 'Calendar', 'Bookings', 'Team', 'Analytics'].map((n) => (
        <span key={n} className={`mock__nav ${n === 'Calendar' ? 'is-active' : ''}`}>
          {n}
        </span>
      ))}
    </aside>
    <div className="mock__main">
      <div className="mock__bar">
        <b>Glow Salon · Today</b>
        <span className="mock__cta">+ New booking</span>
      </div>
      <div className="mock__stats">
        <span>
          <small>Bookings</small>
          <b>24</b>
        </span>
        <span>
          <small>Revenue</small>
          <b>$1,280</b>
        </span>
        <span>
          <small>Double bookings</small>
          <b className="is-zero">0</b>
        </span>
      </div>
      <div className="cal">
        <span className="cal__corner" />
        {STAFF.map((s) => (
          <span key={s} className="cal__staff">
            {s}
          </span>
        ))}
        {HOURS.map((h, i) => (
          <span key={h} className="cal__hour" style={{ gridRow: `${i * 2 + 2} / span 2` }}>
            {h}
          </span>
        ))}
        {APPTS.map((a) => (
          <span
            key={`${a.col}-${a.start}`}
            className={`cal__appt cal__appt--${a.tone}`}
            style={{ gridColumn: a.col + 1, gridRow: `${a.start + 1} / span ${a.span}` }}
          >
            <b>{a.label}</b>
            <small>{a.who}</small>
          </span>
        ))}
      </div>
    </div>
  </div>
);

const NODES = [
  { x: 6, y: 16, type: 'Trigger', label: 'Stripe webhook', tone: 'lime' },
  { x: 38, y: 16, type: 'Code', label: 'Verify & dedupe', tone: 'plain' },
  { x: 38, y: 58, type: 'Branch', label: 'Amount > $100?', tone: 'sun' },
  { x: 70, y: 40, type: 'HTTP', label: 'Notify Slack', tone: 'plain' },
  { x: 70, y: 76, type: 'Email', label: 'Send receipt', tone: 'coral' }
];

export const FlowForgeMock = () => (
  <div className="mock mock--ff" aria-hidden>
    <div className="ff__toolbar">
      <span className="mock__logo">
        <i /> FlowForge
      </span>
      <span className="ff__name">payment-received.flow</span>
      <span className="ff__run">▶ Run</span>
    </div>
    <div className="ff__canvas">
      <svg className="ff__wires" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M27 24 C 33 24, 33 24, 38 24" />
        <path d="M49 32 C 49 44, 49 48, 49 58" />
        <path d="M60 66 C 66 66, 64 48, 70 48" />
        <path d="M60 66 C 66 66, 64 84, 70 84" />
      </svg>
      {NODES.map((n) => (
        <span key={n.label} className={`ff__node ff__node--${n.tone}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <small>{n.type}</small>
          <b>{n.label}</b>
          <i className="ff__ok">✓</i>
        </span>
      ))}
      <span className="ff__log">
        <i /> run #2042 completed · 5/5 nodes · 2.6s
      </span>
    </div>
  </div>
);
