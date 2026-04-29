import styles from './styles.module.css';
import { FaClock } from 'react-icons/fa';

export function Logo() {
  return (
    <div className={styles.logo}>
      <a className={styles.logoLink} href="#">
        <FaClock />
        <span>Pomodoro</span>
      </a>
    </div>
  );
}