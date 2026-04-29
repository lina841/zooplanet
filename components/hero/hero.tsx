// components/hero/hero.tsx
import Image from 'next/image';

export default function Hero() {
  return (
    <section style={{ position: 'relative', width: '100%', height: '500px' }}>
      <Image
        src="/Background (1).png"
        alt="ZooPlanet hero background"
        fill
        style={{ objectFit: 'cover' }}
        priority
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          textAlign: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          padding: '1.5rem 2rem',
          borderRadius: '12px',
          width: '80%',
          maxWidth: '600px',
        }}
      >
        <h2>The Organic Curator for your beloved companions</h2>
        <p>Quality, health, and design-led pet wellness.</p>
      </div>
    </section>
  );
}