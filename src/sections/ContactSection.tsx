import './ContactSection.css';

const email = 'tanishqray65617@gmail.com';
const phone = '+91 7694091361';

export function ContactSection() {
  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <h1 id="contact-title">Get in touch</h1>
      <a className="contact-page__email" href={'mailto:' + email}>{email}</a>

      <dl className="contact-page__links">
        <div>
          <dt>Instagram</dt>
          <dd><a href="https://www.instagram.com/tani.shqray/" target="_blank" rel="noopener noreferrer">@tani.shqray ↗</a></dd>
        </div>
        <div>
          <dt>LinkedIn</dt>
          <dd><a href="https://www.linkedin.com/in/tanishqray65617/" target="_blank" rel="noopener noreferrer">Tanishq Ray ↗</a></dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd><a href="tel:+917694091361">{phone}</a></dd>
        </div>
      </dl>
    </section>
  );
}
