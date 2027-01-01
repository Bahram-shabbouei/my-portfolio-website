// src/components/SocialLinks.tsx
import React from 'react';
import { socialLinks } from '../data/profile';

/** Icons mit Links zu meinen Profilen. Aussehen und Abstand bestimmt die umgebende Komponente. */
const SocialLinks: React.FC<{ linkClassName?: string }> = ({ linkClassName }) => (
  <>
    {socialLinks.map(({ name, url, icon: Icon }) => (
      <a
        key={name}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Besuche mein ${name} Profil`}
        title={name}
        className={linkClassName}
      >
        <Icon />
      </a>
    ))}
  </>
);

export default SocialLinks;
