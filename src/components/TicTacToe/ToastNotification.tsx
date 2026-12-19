import styles from './ToastNotification.module.css';

interface ToastNotificationProps {
  message: string;
  deleteTime: number;
}

const ToastNotification = ({ message, deleteTime }: ToastNotificationProps) => (
  <div
    className={styles['toast-container']}
    role="status"
    style={{ animationDelay: `${deleteTime}ms` }}
  >
    {message}
  </div>
);

export default ToastNotification;
