import styles from './ContactModal.module.css';

import type React from 'react';

interface ContactFormProps {
  isSubmitting: boolean;
  hasError: boolean;
  onSubmit: React.SubmitEventHandler<HTMLFormElement>;
}

const ContactForm = ({
  isSubmitting,
  hasError,
  onSubmit,
}: ContactFormProps) => (
  <form onSubmit={onSubmit} className={styles.form}>
    <label htmlFor="contact-name">name</label>
    <input
      id="contact-name"
      type="text"
      name="name"
      required
      autoComplete="name"
    />

    <label htmlFor="contact-email">email</label>
    <input
      id="contact-email"
      type="email"
      name="email"
      required
      autoComplete="email"
    />

    <label htmlFor="contact-message">message</label>
    <textarea id="contact-message" name="message" rows={5} required />

    {hasError ? (
      <p className={styles.errorMessage}>
        something went wrong — try emailing me directly.
      </p>
    ) : null}

    <button
      type="submit"
      className={styles.submitButton}
      disabled={isSubmitting}
    >
      {isSubmitting ? 'sending...' : 'send'}
    </button>
  </form>
);

export default ContactForm;
