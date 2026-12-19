import { useState } from 'react';

import ContactForm from './ContactForm';
import styles from './ContactModal.module.css';

import type React from 'react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const sendContactForm = async (data: FormData): Promise<FormState> => {
  try {
    const res = await fetch('https://formspree.io/f/mwvjeyne', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });
    return res.ok ? 'success' : 'error';
  } catch {
    return 'error';
  }
};

const ContactModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>('idle');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    void sendContactForm(new FormData(e.currentTarget)).then(setFormState);
  };

  return (
    <>
      <button
        className={styles.stickyButton}
        onClick={() => {
          setIsOpen(true);
        }}
        aria-label="Open contact form"
      >
        🤝 work with me
      </button>

      {isOpen ? (
        <div
          className={styles.overlay}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <button
              className={styles.closeButton}
              onClick={() => {
                setIsOpen(false);
              }}
              aria-label="Close contact form"
            >
              ×
            </button>
            <h2 id="contact-modal-title">let&apos;s talk</h2>

            {formState === 'success' ? (
              <p className={styles.successMessage}>
                message sent — i&apos;ll be in touch soon.
              </p>
            ) : (
              <ContactForm
                isSubmitting={formState === 'submitting'}
                hasError={formState === 'error'}
                onSubmit={handleSubmit}
              />
            )}
          </div>
        </div>
      ) : null}
    </>
  );
};

export default ContactModal;
