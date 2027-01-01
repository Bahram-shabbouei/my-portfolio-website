// src/components/privacy/PrivacyTextEn.tsx
import { CONTACT_EMAIL } from '../../data/profile';

const PrivacyTextEn = () => (
  <>
    <p>
      <strong>This is a translation. Only the German version is legally binding.</strong>
    </p>

    <h3>1. Controller</h3>
    <p>
      Bahram Shabbouei Hagh<br />
      Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </p>

    <h3>2. Visiting this website (GitHub Pages)</h3>
    <p>
      This website is hosted on GitHub Pages, a service of GitHub, Inc. (USA). When you visit it, GitHub stores the IP
      address of visitors for security reasons. The legal basis is Art. 6(1)(f) GDPR. My legitimate interest is the
      secure operation of the website. More information:{' '}
      <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
        GitHub privacy statement
      </a>.
    </p>

    <h3>3. Contact form</h3>
    <p>
      When you submit the form, I process your name, your email address and your message, as well as optional details
      (phone, address), in order to answer your request. The legal basis is Art. 6(1)(b) GDPR if it concerns a contract
      or steps prior to a contract, otherwise Art. 6(1)(f) GDPR. My legitimate interest is answering requests. These
      services are involved in the transmission:
    </p>
    <ul>
      <li>
        <strong>Render</strong> (Render Services, Inc., USA; server location Frankfurt am Main) runs the server that
        receives the form. A connection is already made when you open a page with a form, so that the server is ready.
        Your IP address is transmitted in the process. It is also used for a short time to limit the number of requests
        and prevent abuse.
      </li>
      <li>
        <strong>Resend</strong> (Plus Five Five, Inc., USA) delivers the message to me as an email.
      </li>
      <li>
        <strong>Gmail</strong> (Google Ireland Limited, Ireland) is my email mailbox.
      </li>
    </ul>
    <p>
      The messages are not stored in a database on the server itself. I delete them from my mailbox after six months at
      the latest, unless there are legal retention obligations.
    </p>

    <h3>4. Transfer to the USA</h3>
    <p>
      The providers named above may process data in the USA. This is based on the EU-US Data Privacy Framework, where the
      provider is certified under it, or on the standard contractual clauses of the European Commission.
    </p>

    <h3>5. Cookies and external links</h3>
    <p>
      This website does not set cookies and does not use analytics tools. The icons for LinkedIn, GitHub and Xing are
      simple links. Data is only transmitted to the provider when you click on them. If you choose a language at the top,
      your browser remembers this choice on your device. It is not transmitted to me.
    </p>

    <h3>6. Your rights</h3>
    <p>
      You have the right of access, rectification, erasure, restriction of processing and data portability. You can
      object to processing based on Art. 6(1)(f) GDPR. An email to the address above is sufficient. You can also lodge a
      complaint with a data protection supervisory authority.
    </p>

    <p>Last updated: January 2027</p>
  </>
);

export default PrivacyTextEn;
