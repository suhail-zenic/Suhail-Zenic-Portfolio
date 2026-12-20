import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { scrollToId, useProject } from './utils';

/** Floating "cart" that shows the services a visitor has added to their project. */
const ProjectCart = () => {
  const list = useProject();
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const el = document.querySelector('#contact');
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setContactInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = list.length > 0 && !contactInView;

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="pcart"
          onClick={() => scrollToId('#contact')}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        >
          <span className="pcart__icon">
            <FiShoppingBag aria-hidden />
            <motion.b key={list.length} initial={{ scale: 0.3 }} animate={{ scale: 1 }}>
              {list.length}
            </motion.b>
          </span>
          <span className="pcart__text">
            <strong>Your project</strong>
            <small>
              {list.length} service{list.length === 1 ? '' : 's'} · Review &amp; send
            </small>
          </span>
          <FiArrowRight className="pcart__arrow" aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ProjectCart;
