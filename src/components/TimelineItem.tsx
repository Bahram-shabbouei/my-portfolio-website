// src/components/TimelineItem.tsx
import React from 'react';
import Reveal from './Reveal';
import styles from './TimelineItem.module.css';
import { useLanguage } from '../i18n/useLanguage';
import type { TimelineEvent } from '../types/timeline';
import { formatPeriod } from '../utils/formatPeriod';

interface TimelineItemProps {
  event: TimelineEvent;
  position: 'left' | 'right'; // Wir geben die Position explizit vor
}

const TimelineItem: React.FC<TimelineItemProps> = ({ event, position }) => {
  const { language } = useLanguage();
  // Bestimme die CSS-Klasse basierend auf der Position
  const containerClass = position === 'left' ? styles.left : styles.right;

  return (
    <Reveal className={`${styles.timelineItem} ${containerClass}`}>
      <div className={styles.dot}></div>
      <div className={styles.content}>
        <div className={styles.date}>{formatPeriod(event.period, language)}</div>
        <h3 className={styles.title}>{event.title[language]}</h3>
        <p className={styles.subtitle}>{event.subtitle[language]}</p>
        {event.description && (
          <p className={styles.description}>{event.description[language]}</p>
        )}
      </div>
    </Reveal>
  );
};

export default TimelineItem;
