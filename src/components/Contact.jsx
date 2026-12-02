import { useState } from 'react';
import { ArrowUpRight, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.text) setStatus({ type: '', text: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    const subjectEncoded = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    setStatus({
      type: 'success',
      text: 'Opening your email client with your message details. You can also reach me directly at asinmurugesan26@gmail.com.',
    });
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section-secondary contact">
      <div className="container">
        <div className="contact__header">
          <span className="label-micro contact__eyebrow">05 / GET IN TOUCH</span>
          <h2 className="contact__headline font-display">
            HAVE A
            <br />
            PROJECT IN MIND?
            <br />
            <span className="accent-red">LET&apos;S BUILD</span>
            <br />
            SOMETHING GREAT<span className="accent-red">.</span>
          </h2>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__info-block">
              <span className="label-micro contact__label">NAME</span>
              <p className="contact__val font-display">{PROFILE.name}</p>
            </div>

            <div className="contact__info-block">
              <span className="label-micro contact__label">EMAIL</span>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="contact__link font-display"
              >
                <span>{PROFILE.contact.email}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>

            <div className="contact__info-block">
              <span className="label-micro contact__label">PHONE</span>
              <a href={PROFILE.contact.phoneHref} className="contact__link font-display">
                <span>{PROFILE.contact.phone}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>

            <div className="contact__info-block">
              <span className="label-micro contact__label">LINKEDIN</span>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact__link font-display"
              >
                <span>linkedin.com/in/asin-murugesan-a278b8439</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>

            <div className="contact__quick-actions">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="btn-editorial btn-editorial-solid"
              >
                <Mail size={15} strokeWidth={1.75} />
                <span>EMAIL ME</span>
              </a>
              <a
                href={PROFILE.contact.phoneHref}
                className="btn-editorial btn-editorial-dark"
              >
                <Phone size={15} strokeWidth={1.75} />
                <span>CALL</span>
              </a>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__field">
              <label htmlFor="contact-name" className="label-micro">
                NAME *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="label-micro">
                EMAIL *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject" className="label-micro">
                SUBJECT *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Project inquiry or opportunity"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="contact__error">{errors.subject}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="label-micro">
                MESSAGE *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about your project or role..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="contact__error">{errors.message}</span>}
            </div>

            <div className="contact__submit-row">
              <button type="submit" className="btn-editorial btn-editorial-solid">
                <Send size={15} strokeWidth={1.75} />
                <span>SEND MESSAGE</span>
              </button>
            </div>

            {status.text && (
              <p
                className={`contact__status ${
                  status.type === 'error' ? 'is-error' : 'is-success'
                }`}
                role="status"
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
