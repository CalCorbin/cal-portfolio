import Image from 'next/image';
import { useState } from 'react';

import styles from './Ship.module.css';
import ShipMissions from './ShipMissions';

import type { IShip } from './ShipInterface';

const Ship = ({ ship }: IShip) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMissionOpening = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div
      className={styles['ship-card']}
      data-testid={`ship-${ship.id}`}
      key={ship.id}
    >
      <h2>{ship.name}</h2>
      {ship.image ? (
        <Image
          src={ship.image}
          alt="spacex ship"
          width={320}
          height={320}
          unoptimized
          data-testid={`ship-image-${ship.id}`}
        />
      ) : (
        <div data-testid={`ship-no-image-${ship.id}`}>No Image Available</div>
      )}
      <div className={styles['ship-card-body']}>
        <div>
          <strong>Status:</strong> {ship.active ? 'Active' : 'Inactive'}
        </div>
        <div>
          <strong>Home Port:</strong> {ship.home_port}
        </div>
        <div>
          <strong>Weight:</strong>{' '}
          {ship.weight_lbs ? `${ship.weight_lbs} lbs` : 'Unknown'}
        </div>
        <div>
          <strong>URL:</strong>{' '}
          {ship.url ? (
            <a
              href={ship.url}
              target="_blank"
              rel="noreferrer"
              data-testid={`ship-url-${ship.id}`}
            >
              Marine Traffic Data
            </a>
          ) : (
            <span data-testid={`no-url-${ship.id}`}>Data Unavaiable</span>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={handleMissionOpening}
        data-testid={`missions-button-${ship.id}`}
      >
        Missions
      </button>
      {isOpen ? (
        <ShipMissions ship={ship} onClose={handleMissionOpening} />
      ) : null}
    </div>
  );
};

export default Ship;
