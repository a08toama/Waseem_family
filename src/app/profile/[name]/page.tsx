import { notFound } from 'next/navigation';
import Image from 'next/image';
import { familyData } from '@/data/family';
import AgeBadge from '@/components/AgeBadge';
import ProfileEditor from '@/components/ProfileEditor';
import styles from './profile.module.css';

interface ProfilePageProps {
  params: Promise<{
    name: string;
  }>;
}

// Generate static params for all 8 members to optimize rendering
export function generateStaticParams() {
  return familyData.map((member) => ({
    name: member.slug,
  }));
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const resolvedParams = await params;
  const member = familyData.find(m => m.slug === resolvedParams.name);

  if (!member) {
    notFound();
  }

  return (
    <div className={styles.container} style={{ '--theme-color': member.colorTheme } as React.CSSProperties}>
      
      {/* Profile Header */}
      <div className={`${styles.header} glass-panel`}>
        <div className={styles.avatarSection}>
          {member.avatarUrl ? (
            <div className={styles.avatarWrapper} style={{ backgroundColor: member.colorTheme }}>
              <Image 
                src={member.avatarUrl} 
                alt={member.name}
                fill
                className={styles.avatarImage}
                priority
              />
            </div>
          ) : (
            <div className={styles.avatarPlaceholder} style={{ backgroundColor: member.colorTheme }}>
              {member.name.charAt(0)}
            </div>
          )}
        </div>
        
        <div className={styles.infoSection}>
          <div className={styles.titleRow}>
            <h1 className="title-xl">{member.name}</h1>
            <AgeBadge dateOfBirth={member.dateOfBirth} />
          </div>
          <p className={styles.bio}>{member.bio}</p>
        </div>
      </div>

      {/* Main Content Areas - Now Visitor Editable */}
      <div className={styles.contentGrid}>
        <ProfileEditor memberId={member.id} />
      </div>
      
    </div>
  );
}
