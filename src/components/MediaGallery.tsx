'use client';

import { useState } from 'react';
import { Media } from '@/types';
import styles from './MediaGallery.module.css';

interface MediaGalleryProps {
  media: Media[];
}

export default function MediaGallery({ media }: MediaGalleryProps) {
  const [filterType, setFilterType] = useState<'all' | 'year' | 'event'>('all');
  const [filterValue, setFilterValue] = useState<string>('all');

  const years = Array.from(new Set(media.map(m => m.year))).sort((a, b) => b - a);
  const events = Array.from(new Set(media.map(m => m.event))).sort();

  const filteredMedia = media.filter(m => {
    if (filterType === 'all') return true;
    if (filterType === 'year') return m.year.toString() === filterValue;
    if (filterType === 'event') return m.event === filterValue;
    return true;
  });

  if (media.length === 0) {
    return (
      <div className={`${styles.emptyState} glass-panel`}>
        <p className="text-muted">No media available yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className={styles.galleryContainer}>
      <div className={styles.controls}>
        <div className={styles.filterGroup}>
          <button 
            className={`${styles.filterBtn} ${filterType === 'all' ? styles.active : ''}`}
            onClick={() => setFilterType('all')}
          >
            All
          </button>
          
          <select 
            className={styles.select}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'all') setFilterType('all');
              else {
                setFilterType('year');
                setFilterValue(val);
              }
            }}
            value={filterType === 'year' ? filterValue : 'all'}
          >
            <option value="all">By Year</option>
            {years.map(y => <option key={y} value={y.toString()}>{y}</option>)}
          </select>
          
          <select 
            className={styles.select}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'all') setFilterType('all');
              else {
                setFilterType('event');
                setFilterValue(val);
              }
            }}
            value={filterType === 'event' ? filterValue : 'all'}
          >
            <option value="all">By Event</option>
            {events.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
      </div>

      <div className={styles.grid}>
        {filteredMedia.map(item => (
          <div key={item.id} className={`${styles.mediaCard} glass-panel`}>
            {/* Using a placeholder div for image currently since we don't have actual files */}
            <div className={styles.mediaPlaceholder}>
              <span className={styles.mediaYear}>{item.year}</span>
              <span className={styles.mediaEvent}>{item.event}</span>
            </div>
            {item.caption && (
              <div className={styles.caption}>
                <p>{item.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
