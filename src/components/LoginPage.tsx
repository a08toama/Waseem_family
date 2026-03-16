'use client';

import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import styles from './login.module.css';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = login(password);
    if (!success) {
      setError('Incorrect password');
      setPassword('');
    }
  };

  return (
    <div className={styles.container}>
      <div className={`glass-panel ${styles.loginBox}`}>
        <h1 className="title-md" style={{ marginBottom: '1rem' }}>Family Vault</h1>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>
          Enter the family password to access memories.
        </p>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password" 
            className={styles.input}
            required
            autoFocus
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.button}>
            Unlock Vault
          </button>
        </form>
      </div>
    </div>
  );
}
