import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile } from '../../data/portfolioData';
import XIcon from '../common/XIcon';
import './contact.css';

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState('idle');

  const sendEmail = (e) => {
    e.preventDefault();
    if (!form.current) return;
    setStatus('sending');

    emailjs
      .sendForm(
        'service_j8b430d',
        'template_zfqib6p',
        form.current,
        'x_eGsTzNIytKNbJ_q'
      )
      .then(
        () => {
          setStatus('success');
          form.current.reset();
        },
        () => {
          setStatus('error');
        }
      );
  };

  return (
    <section id="contact" className="contact section">
      <h2 className="section__title">Get in touch</h2>
      <span className="section__subtitle">Contact Me</span>

      <div className="contact__container container grid">
        <div className="contact__content">
          <h3 className="contact__title">Find me online</h3>

          <div className="contact__info">
            <div className="contact__card">
              <i className="bx bx-mail-send contact__card-icon" aria-hidden="true"></i>
              <h3 className="contact__card-title">Email</h3>
              <span className="contact__card-data">{profile.email}</span>
              <a href={`mailto:${profile.email}`} className="contact__button">
                Write me
                <i className="bx bx-right-arrow-alt contact__button-icon" aria-hidden="true"></i>
              </a>
            </div>

            {profile.socials.map((social) => (
              <div className="contact__card" key={social.name}>
                <span className="contact__card-icon" aria-hidden="true">
                  {social.customSvg ? (
                    <XIcon size={24} />
                  ) : (
                    <i className={social.boxIcon}></i>
                  )}
                </span>
                <h3 className="contact__card-title">{social.name}</h3>
                <span className="contact__card-data">{social.handle}</span>
                <a
                  href={social.url}
                  className="contact__button"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect
                  <i className="bx bx-right-arrow-alt contact__button-icon" aria-hidden="true"></i>
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="contact__content">
          <h3 className="contact__title">Write me a message</h3>
          <form ref={form} onSubmit={sendEmail} className="contact__form">
            <div className="contact__form-div">
              <label htmlFor="contact-name" className="contact__form-tag">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                className="contact__form-input"
                placeholder="Insert your name"
              />
            </div>

            <div className="contact__form-div">
              <label htmlFor="contact-email" className="contact__form-tag">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                className="contact__form-input"
                placeholder="Insert your email"
              />
            </div>

            <div className="contact__form-div contact__form-area">
              <label htmlFor="contact-message" className="contact__form-tag">
                Message
              </label>
              <textarea
                id="contact-message"
                name="project"
                cols="30"
                rows="10"
                required
                className="contact__form-input"
                placeholder="Write your message"
              />
            </div>

            <button
              type="submit"
              className="button button--flex"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
              <i className="uil uil-message button__icon" aria-hidden="true"></i>
            </button>

            {status === 'success' && (
              <p className="contact__status contact__status--success" role="status">
                Message sent! I will get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__status contact__status--error" role="alert">
                Could not send right now. Please email me at{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
