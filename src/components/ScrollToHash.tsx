import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// React Router changes the URL without scrolling, so links such as /#features need this to reach their section
const ScrollToHash = () => {
  const { hash, key, pathname, state } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Switching language keeps the visitor where they were on the page
    if (state?.keepScroll) return;
    if (hash) {
      // Wait for the phone menu to finish closing, because its animation cancels a smooth scroll
      const timer = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }, window.innerWidth < 768 ? 400 : 0);
      return () => window.clearTimeout(timer);
    }
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0 });
    }
    // key changes on every click, so clicking the same link twice scrolls again
  }, [hash, key, pathname, state, navigationType]);

  return null;
};

export default ScrollToHash;
