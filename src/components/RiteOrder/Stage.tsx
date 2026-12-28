'use client';

import Image from 'next/image';
import { useState } from 'react';

import { RITE_ORDER_IMAGE, RITE_ORDER_NOTES } from '../../constants/riteOrder';
import styles from './RiteOrder.module.css';

const Stage = () => {
  const [active, setActive] = useState<string | null>(null);
  const linkProps = (id: string) => {
    const show = () => {
      setActive(id);
    };
    const hide = () => {
      setActive(null);
    };
    return {
      href: `#${id}`,
      'data-active': active === id,
      onMouseEnter: show,
      onFocus: show,
      onMouseLeave: hide,
      onBlur: hide,
    };
  };

  return (
    <section className={styles.stage} aria-label="Rite Order, annotated">
      <figure className={styles.shot}>
        <div className={styles.shotFrame}>
          <Image
            src={RITE_ORDER_IMAGE.src}
            alt={RITE_ORDER_IMAGE.alt}
            width={RITE_ORDER_IMAGE.width}
            height={RITE_ORDER_IMAGE.height}
            preload
          />
          {RITE_ORDER_NOTES.map((note, index) =>
            note.pin ? (
              <a
                key={note.id}
                className={styles.pin}
                {...linkProps(note.id)}
                style={note.pin}
                aria-label={`${index + 1}: ${note.title}`}
                data-testid={`pin-${note.id}`}
              >
                {index + 1}
              </a>
            ) : null
          )}
        </div>
      </figure>
      <ol className={styles.notes}>
        {RITE_ORDER_NOTES.map((note, index) => (
          <li key={note.id}>
            <a className={styles.note} {...linkProps(note.id)}>
              <span className={styles.number}>{index + 1}</span>
              <span>
                <strong>{note.title}</strong>
                {note.summary}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Stage;
