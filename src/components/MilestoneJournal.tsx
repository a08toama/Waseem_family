import { JournalEntry } from '@/types';
import styles from './MilestoneJournal.module.css';

interface MilestoneJournalProps {
  entries: JournalEntry[];
}

export default function MilestoneJournal({ entries }: MilestoneJournalProps) {
  if (entries.length === 0) {
    return (
      <div className={`${styles.emptyState} glass-panel`}>
        <p className="text-muted">No journal entries yet.</p>
      </div>
    );
  }

  return (
    <div className={styles.journalContainer}>
      {entries.map(entry => (
        <div key={entry.id} className={`${styles.entryCard} glass-panel`}>
          <div className={styles.entryHeader}>
            <span className={styles.categoryBadge}>{entry.category}</span>
            <span className={styles.date}>
              {new Date(entry.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
          <h3 className={styles.title}>{entry.title}</h3>
          <p className={styles.content}>{entry.content}</p>
        </div>
      ))}
    </div>
  );
}
