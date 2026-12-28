'use client';

import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { useState } from 'react';

import styles from './Card.module.css';

import type { Project } from '../../constants/projects';

export interface CardProps {
  data: Project;
}

const Card = ({ data }: CardProps) => {
  const [hidden, setHidden] = useState(true);

  return (
    <article className={styles.cardSlot}>
      <a
        className={styles.simpleCard}
        href={data.link}
        target="_self"
        rel="noreferrer"
        onMouseEnter={() => {
          setHidden(!hidden);
        }}
      >
        <div className={styles.imageWrapper}>
          <Image
            alt={data.title}
            src={data.img}
            width={288}
            height={240}
            data-testid={`card-image-${data.id}`}
          />
          <span
            data-testid="card-overlay"
            className={styles.overlay}
            aria-hidden={hidden}
          >
            {data.description}
          </span>
        </div>
        {data.title}
      </a>
      {data.caseStudy ? (
        <a
          className={styles.caseStudy}
          href={data.caseStudy}
          data-testid={`card-case-study-${data.id}`}
        >
          read the case study
          <FontAwesomeIcon icon={faArrowRight} />
        </a>
      ) : null}
    </article>
  );
};

export default Card;
