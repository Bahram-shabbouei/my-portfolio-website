// src/components/Reveal.tsx
import React, { useEffect, useRef, useState } from 'react';
import styles from './Reveal.module.css';

interface RevealProps {
  className?: string;
  children: React.ReactNode;
}

/** Blendet den Inhalt einmal sanft ein, sobald er beim Scrollen sichtbar wird. */
const Reveal: React.FC<RevealProps> = ({ className = '', children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${styles.reveal} ${isVisible ? styles.visible : ''} ${className}`}>
      {children}
    </div>
  );
};

export default Reveal;
