import { contact } from "../data/site";

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="section">
      <div className="contact-inner">
        <h2 className="section-title contact-title">contact me</h2>
        <p className="contact-message">{contact.message}</p>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
        </div>
        <p className="copyright">© 2026 Nikhita Bhatt</p>
      </div>
    </section>
  );
}
