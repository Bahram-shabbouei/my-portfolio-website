// src/pages/FullContactPage.tsx
import React from 'react';
import { Link } from 'react-router-dom'; // Für den "Zurück"-Link
import Section from '../components/Section';
import FullContactForm from '../components/FullContactForm'; // Importiert das große Formular

const FullContactPage: React.FC = () => {
  return (
    // Wir nutzen unsere wiederverwendbare Section-Komponente für ein konsistentes Aussehen
    <Section title="Detailliertes Kontaktformular" id="full-contact">
      <p className="fullContactDescription" style={{ marginBottom: '2rem', color: '#475569' }}>
        Beschreiben Sie hier Ihr Anliegen im Detail. Ich werde mich so schnell wie möglich bei Ihnen melden.
      </p>
      <div style={{
        backgroundColor: '#e9e4e456',
        padding: '2.5rem',
        borderRadius: '12px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
        marginBottom: '2.5rem'
      }}>
        <FullContactForm />
      </div>
      
            <div className="contactPageLinkContainer" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link 
          to="/" 
          style={{ 
            display: 'inline-block',
            backgroundColor: '#0369a1', // رنگ آبی هیرو
            color: '#ffffff', 
            textDecoration: 'none',
            padding: '0.75rem 2rem',
            borderRadius: '8px',
            fontWeight: '600',
            boxShadow: '0 4px 6px -1px rgba(3, 105, 161, 0.2), 0 2px 4px -2px rgba(3, 105, 161, 0.2)',
            transition: 'all 0.2s ease-in-out',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#0284c7';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(3, 105, 161, 0.3), 0 4px 6px -4px rgba(3, 105, 161, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0369a1';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(3, 105, 161, 0.2), 0 2px 4px -2px rgba(3, 105, 161, 0.2)';
          }}
        >
          ← Zurück zur Hauptseite
        </Link>
      </div>
    </Section>
  );
};

export default FullContactPage;