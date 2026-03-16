'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './ProfileEditor.module.css';

interface ProfileEditorProps {
  memberId: string;
}

export default function ProfileEditor({ memberId }: ProfileEditorProps) {
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedContent = localStorage.getItem(`profile_content_${memberId}`);
    if (savedContent) {
      setContent(savedContent);
    }
    
    const savedImages = localStorage.getItem(`profile_images_${memberId}`);
    if (savedImages) {
      try {
        setImages(JSON.parse(savedImages));
      } catch (e) {
        console.error(e);
      }
    }
  }, [memberId]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setContent(val);
    localStorage.setItem(`profile_content_${memberId}`, val);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const newImages = [...images, base64String];
        setImages(newImages);
        try {
          localStorage.setItem(`profile_images_${memberId}`, JSON.stringify(newImages));
        } catch (error) {
          console.warn('Storage quota exceeded, images will only be kept in memory for this session.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Only render once mounted on the client to prevent hydration mismatch due to localStorage
  if (!mounted) return null;

  return (
    <div className={styles.editorContainer}>
      <div className={styles.section}>
        <h2 className="title-md" style={{ marginBottom: '1rem' }}>Notes & Stories</h2>
        <textarea
          className={styles.textarea}
          value={content}
          onChange={handleContentChange}
          placeholder="Write your thoughts or stories here. Anyone visiting can edit this section..."
        />
      </div>

      <div className={styles.section}>
        <h2 className="title-md" style={{ marginBottom: '1rem' }}>Visitor Photos</h2>
        
        <div className={styles.uploadArea}>
          <label className={styles.uploadBtn}>
            <span>+ Upload Photo</span>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              className={styles.fileInput} 
            />
          </label>
        </div>
        
        {images.length > 0 && (
          <div className={styles.imageGrid}>
            {images.map((img, index) => (
              <div key={index} className={styles.imageCard}>
                <Image 
                  src={img} 
                  alt={`Uploaded ${index + 1}`} 
                  fill 
                  className={styles.uploadedImage} 
                  unoptimized
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
