import { calculateAge } from '@/lib/utils';
import styles from './AgeBadge.module.css';

interface AgeBadgeProps {
  dateOfBirth: string;
}

export default function AgeBadge({ dateOfBirth }: AgeBadgeProps) {
  const age = calculateAge(dateOfBirth);

  return (
    <div className={styles.badge}>
      <span className={styles.label}>Age</span>
      <span className={styles.value}>{age}</span>
    </div>
  );
}
