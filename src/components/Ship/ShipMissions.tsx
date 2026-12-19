import styles from './Ship.module.css';

import type { IShip } from './ShipInterface';

interface ShipMissionsProps {
  ship: IShip['ship'];
  onClose: () => void;
}

const ShipMissions = ({ ship, onClose }: ShipMissionsProps) => (
  <div className={styles.modal} data-testid={`missions-modal-${ship.id}`}>
    <div className={styles['modal-content']}>
      <button
        type="button"
        onClick={onClose}
        data-testid={`close-button-${ship.id}`}
      >
        x
      </button>
      <h2>{ship.name} Missions</h2>
      {ship.missions?.map((mission) => (
        <div key={`flight-${mission.flight}`}>
          <div>
            <strong>Mission Name:</strong> {mission.name}
          </div>
          <div>
            <strong>Flight Number:</strong> {mission.flight}
          </div>
          <hr />
        </div>
      ))}
    </div>
  </div>
);

export default ShipMissions;
