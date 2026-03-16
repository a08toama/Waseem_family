import Link from 'next/link';
import Image from 'next/image';
import { familyData } from '@/data/family';
import styles from './FamilyGrid.module.css';

export default function FamilyGrid() {
  const mainMember = familyData.find(m => m.slug === 'waseem');
  const otherMembers = familyData.filter(m => m.slug !== 'waseem');

  return (
    <div className={styles.container}>
      {mainMember && (
        <div className={styles.mainMemberSection}>
          <Link href={`/profile/${mainMember.slug}`} className={styles.cardWrapper}>
            <div 
              className={`glass-panel ${styles.card} ${styles.mainCard}`}
              style={{ '--theme-color': mainMember.colorTheme } as React.CSSProperties}
            >
              <div className={styles.avatarContainerMain}>
                {mainMember.avatarUrl ? (
                  <div className={styles.avatarWrapper}>
                    <Image 
                      src={mainMember.avatarUrl} 
                      alt={mainMember.name}
                      fill
                      className={styles.avatarImage}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className={styles.avatarPlaceholder} style={{ backgroundColor: mainMember.colorTheme }}>
                    {mainMember.name.charAt(0)}
                  </div>
                )}
              </div>
              <h2 className={styles.nameMain}>{mainMember.name}</h2>
              <div className={styles.accentBar}></div>
            </div>
          </Link>
        </div>
      )}

      <div className={styles.grid}>
        {otherMembers.map((member) => (
          <Link href={`/profile/${member.slug}`} key={member.id} className={styles.cardWrapper}>
            <div 
              className={`glass-panel ${styles.card}`}
              style={{ '--theme-color': member.colorTheme } as React.CSSProperties}
            >
              <div className={styles.avatarContainer}>
                {member.avatarUrl ? (
                  <div className={styles.avatarWrapper}>
                    <Image 
                      src={member.avatarUrl} 
                      alt={member.name}
                      fill
                      className={styles.avatarImage}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className={styles.avatarPlaceholder} style={{ backgroundColor: member.colorTheme }}>
                    {member.name.charAt(0)}
                  </div>
                )}
              </div>
              <h2 className={styles.name}>{member.name}</h2>
              <div className={styles.accentBar}></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
