// src/pages/PrivacyPage.tsx
import React from 'react';
import Section from '../components/Section';
import styles from './PrivacyPage.module.css';

const CONTACT_EMAIL = 'bahramshabbouei@gmail.com';

const PrivacyPage: React.FC = () => {
  return (
    <Section title="Datenschutzerklärung" id="datenschutz">
      <div className={styles.text}>
        <h3>1. Verantwortlicher</h3>
        <p>
          Bahram Shabbouei Hagh<br />
          E-Mail: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <h3>2. Aufruf der Webseite (GitHub Pages)</h3>
        <p>
          Diese Webseite wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc. (USA). Beim Aufruf speichert
          GitHub aus Sicherheitsgründen die IP-Adresse der Besucher. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
          Mein berechtigtes Interesse ist der sichere Betrieb der Webseite. Weitere Informationen:{' '}
          <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
            Datenschutzerklärung von GitHub
          </a>.
        </p>

        <h3>3. Kontaktformular</h3>
        <p>
          Wenn Sie das Formular absenden, verarbeite ich Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht sowie
          freiwillige Angaben (Telefon, Adresse), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. b DSGVO, wenn es um einen Vertrag oder dessen Anbahnung geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Mein
          berechtigtes Interesse ist die Beantwortung von Anfragen. An der Übermittlung sind diese Dienste beteiligt:
        </p>
        <ul>
          <li>
            <strong>Render</strong> (Render Services, Inc., USA; Serverstandort Frankfurt am Main) betreibt den Server,
            der das Formular entgegennimmt. Eine Verbindung wird bereits hergestellt, wenn Sie eine Seite mit Formular
            öffnen, damit der Server bereit ist. Dabei wird Ihre IP-Adresse übertragen. Sie wird auch kurzzeitig
            verwendet, um die Zahl der Anfragen zu begrenzen und Missbrauch zu verhindern.
          </li>
          <li>
            <strong>Resend</strong> (Plus Five Five, Inc., USA) stellt mir die Nachricht als E-Mail zu.
          </li>
          <li>
            <strong>Gmail</strong> (Google Ireland Limited, Irland) ist mein E-Mail-Postfach.
          </li>
        </ul>
        <p>
          Auf dem Server selbst werden die Nachrichten nicht in einer Datenbank gespeichert. Aus meinem
          Postfach lösche ich sie spätestens nach sechs Monaten, sofern keine gesetzlichen Aufbewahrungspflichten
          bestehen.
        </p>

        <h3>4. Übermittlung in die USA</h3>
        <p>
          Bei den genannten Anbietern können Daten in den USA verarbeitet werden. Grundlage dafür sind das EU-US Data
          Privacy Framework, soweit der Anbieter danach zertifiziert ist, oder die Standardvertragsklauseln der
          EU-Kommission.
        </p>

        <h3>5. Cookies und externe Links</h3>
        <p>
          Diese Webseite setzt keine Cookies und verwendet keine Analyse-Tools. Die Symbole für LinkedIn, GitHub und
          Xing sind einfache Links. Erst wenn Sie darauf klicken, werden Daten an den jeweiligen Anbieter übertragen.
        </p>

        <h3>6. Ihre Rechte</h3>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und
          Datenübertragbarkeit. Einer Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO können Sie
          widersprechen. Eine E-Mail an die oben genannte Adresse genügt. Außerdem können Sie sich bei einer
          Datenschutz-Aufsichtsbehörde beschweren.
        </p>

        <p>Stand: Dezember 2026</p>
      </div>
    </Section>
  );
};

export default PrivacyPage;
