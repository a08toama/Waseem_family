export function calculateAge(dateOfBirth: string): number {
  if (!dateOfBirth) return 0;
  
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getNextBirthdayCountdown(dateOfBirth: string): Countdown {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  
  let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  
  // If the birthday has already occurred this year, set next birthday to next year
  if (today.getTime() > nextBirthday.getTime() + 24 * 60 * 60 * 1000) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }
  
  const diffTime = Math.abs(nextBirthday.getTime() - today.getTime());
  
  const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffTime / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffTime / 1000 / 60) % 60);
  const seconds = Math.floor((diffTime / 1000) % 60);
  
  return { days, hours, minutes, seconds };
}

export function getNextBirthdayDate(dateOfBirth: string): Date {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  
  if (today.getTime() > nextBirthday.getTime() + 24 * 60 * 60 * 1000) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }
  return nextBirthday;
}
