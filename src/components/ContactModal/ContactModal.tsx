'use client';

import { useRef, useState } from 'react';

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

const focusableIn = (node: HTMLElement) =>
  Array.from(
    node.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), textarea:not([disabled])'
    )
  );

const focusFirstField = (node: HTMLDivElement | null) => {
  if (!node) return;
  (node.querySelector('input') ?? focusableIn(node)[0]).focus();
};

const keepTabInside = (e: React.KeyboardEvent<HTMLElement>) => {
  const items = focusableIn(e.currentTarget);
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
};

const ContactModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>('idle');
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    openButtonRef.current?.focus();
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    void sendContactForm(new FormData(e.currentTarget)).then(setFormState);
  };

  return (
    <>
      <button
        ref={openButtonRef}
        className={styles.stickyButton}
        onClick={() => {
          setIsOpen(true);
        }}
        aria-label="work with me"
      >
        <span aria-hidden="true">🤝</span> work with me
      </button>

      {isOpen ? (
        <div
          className={styles.overlay}
          role="presentation"
          onKeyDown={(e) => {
            if (e.key === 'Escape') close();
            if (e.key === 'Tab') keepTabInside(e);
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              close();
            }
          }}
        >
          <div
            ref={focusFirstField}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <button
              className={styles.closeButton}
              onClick={close}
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
