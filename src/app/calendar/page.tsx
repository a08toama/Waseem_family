'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { familyData } from '@/data/family';
import { getNextBirthdayCountdown, getNextBirthdayDate, Countdown } from '@/lib/utils';
import styles from './calendar.module.css';

interface BirthdayList {
  member: typeof familyData[0];
  nextBirthday: Date;
  daysRemaining: number;
}

export default function CalendarPage() {
  const [isClient, setIsClient] = useState(false);

  // Parse and sort birthdays
  const upcomingBirthdays: BirthdayList[] = useMemo(() => {
    return familyData.map(member => {
      const nextBirthday = getNextBirthdayDate(member.dateOfBirth);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diffTime = Math.abs(nextBirthday.getTime() - today.getTime());
      const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      return { member, nextBirthday, daysRemaining };
    }).sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, []);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null; // Avoid hydration mismatch

  return (
    <div className={styles.container}>
      <h1 className="title-xl" style={{ textAlign: 'center', marginBottom: '2rem' }}>Family Calendar</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {upcomingBirthdays.map((item, index) => (
          <Link href={`/profile/${item.member.slug}`} key={item.member.id} className={styles.cardLink}>
            <CountdownCard 
              member={item.member} 
              nextBirthday={item.nextBirthday} 
              isNext={index === 0} 
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

function CountdownCard({ member, nextBirthday, isNext }: { member: typeof familyData[0], nextBirthday: Date, isNext: boolean }) {
  const [countdown, setCountdown] = useState<Countdown | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getNextBirthdayCountdown(member.dateOfBirth));
    }, 1000);
    
    setCountdown(getNextBirthdayCountdown(member.dateOfBirth));

    return () => clearInterval(timer);
  }, [member.dateOfBirth]);

  if (!countdown) return null;

  return (
    <div 
      className={`${styles.heroCard} glass-panel`} 
      style={{ 
        '--theme-color': member.colorTheme,
        transform: isNext ? 'scale(1.02)' : 'none',
        boxShadow: isNext ? '0 8px 32px rgba(0,0,0,0.1)' : 'var(--shadow-md)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease'
      } as React.CSSProperties}
    >
      <div className={styles.heroContent}>
        <div className={styles.heroAvatarContainer}>
          {member.avatarUrl ? (
            <div className={styles.heroAvatarWrapper} style={{ backgroundColor: member.colorTheme }}>
              <Image 
                src={member.avatarUrl} 
                alt={member.name}
                fill
                className={styles.heroAvatarImage}
              />
            </div>
          ) : (
            <div className={styles.heroAvatar} style={{ backgroundColor: member.colorTheme }}>
              {member.name.charAt(0)}
            </div>
          )}
        </div>
        <div className={styles.heroText}>
          <h2 className="title-md" style={{ color: 'var(--color-text-muted)' }}>
            {isNext ? "Next Upcoming Birthday" : "Upcoming Birthday"}
          </h2>
          <h3 className="title-xl" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{member.name}</h3>
          
          <div className={styles.countdownBox}>
            <div className={styles.timeUnit}>
              <span className={styles.timeValue}>{countdown.days}</span>
              <span className={styles.timeLabel}>Days</span>
            </div>
            <span className={styles.timeSeparator}>:</span>
            <div className={styles.timeUnit}>
              <span className={styles.timeValue}>{countdown.hours.toString().padStart(2, '0')}</span>
              <span className={styles.timeLabel}>Hours</span>
            </div>
            <span className={styles.timeSeparator}>:</span>
            <div className={styles.timeUnit}>
              <span className={styles.timeValue}>{countdown.minutes.toString().padStart(2, '0')}</span>
              <span className={styles.timeLabel}>Mins</span>
            </div>
            <span className={styles.timeSeparator}>:</span>
            <div className={styles.timeUnit}>
              <span className={styles.timeValue}>{countdown.seconds.toString().padStart(2, '0')}</span>
              <span className={styles.timeLabel}>Secs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
