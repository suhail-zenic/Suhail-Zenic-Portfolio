import { useEffect, useState } from 'react';

export const scrollToId = (id) => {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/** Add a topic to the project "cart" (the contact form's topic chips). */
export const addToProject = (topic) => {
  window.dispatchEvent(new CustomEvent('prefill-contact', { detail: topic }));
};

export const removeFromProject = (topic) => {
  window.dispatchEvent(new CustomEvent('project-remove', { detail: topic }));
};

/** Jump to the contact form and pre-fill the "what do you need" field. */
export const startProject = (topic) => {
  if (topic) addToProject(topic);
  scrollToId('#contact');
};

/* Shared project list, owned by the contact form and broadcast to listeners. */
let projectList = [];

export const publishProject = (list) => {
  projectList = list;
  window.dispatchEvent(new CustomEvent('project-change', { detail: list }));
};

export const useProject = () => {
  const [list, setList] = useState(projectList);
  useEffect(() => {
    const on = (e) => setList(e.detail);
    window.addEventListener('project-change', on);
    return () => window.removeEventListener('project-change', on);
  }, []);
  return list;
};

export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

export const SectionHeader = ({ eyebrow, title, accent, children, align = 'left' }) => {
  return (
    <header className={`section-head section-head--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">
        {title} {accent && <em className="serif-accent">{accent}</em>}
      </h2>
      {children && <p className="section-lede">{children}</p>}
    </header>
  );
};
