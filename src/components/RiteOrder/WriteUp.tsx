import {
  RITE_ORDER_ABOUT,
  RITE_ORDER_NOTES,
  RITE_ORDER_STACK,
  RITE_ORDER_TESTING,
} from '../../constants/riteOrder';
import styles from './RiteOrder.module.css';

const WriteUp = () => (
  <div className={styles.column}>
    <section aria-labelledby="what-it-does">
      <h2 id="what-it-does">what it does</h2>
      {RITE_ORDER_ABOUT.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
    <section aria-labelledby="how-its-built">
      <h2 id="how-its-built">how it&apos;s built</h2>
      <dl className={styles.stack}>
        {RITE_ORDER_STACK.map(({ layer, tools }) => (
          <div key={layer}>
            <dt>{layer}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
    <section aria-labelledby="hard-parts">
      <h2 id="hard-parts">the hard parts</h2>
      {RITE_ORDER_NOTES.map((note, index) => (
        <section key={note.id} id={note.id} className={styles.part}>
          <h3>
            <span className={styles.number}>{index + 1}</span>
            {note.title}
          </h3>
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </section>
    <section aria-labelledby="testing">
      <h2 id="testing">testing</h2>
      {RITE_ORDER_TESTING.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  </div>
);

export default WriteUp;
