'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookieConsent');
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-surface border border-border rounded-xl p-4 shadow-xl z-50"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Cookie Policy
          </h3>
          <p className="text-sm text-text-secondary mb-4">
            We use cookies to improve your experience and serve personalized ads. 
            By continuing, you agree to our use of cookies.
          </p>
          <div className="flex gap-2">
            <button
              onClick={accept}
              className="flex-1 px-4 py-2 bg-accent-default text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Accept
            </button>
            <button
              onClick={reject}
              className="flex-1 px-4 py-2 bg-surfaceLight text-text-secondary rounded-lg font-medium text-sm hover:bg-border transition-colors"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}