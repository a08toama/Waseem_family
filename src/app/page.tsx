import FamilyGrid from '@/components/FamilyGrid';

export default function Home() {
  return (
    <div style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="title-xl" style={{ marginBottom: '1rem' }}>Waseem Family</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Welcome to our private space to celebrate memories, document milestones, and share stories together.
        </p>
      </div>
      
      <FamilyGrid />
    </div>
  );
}
