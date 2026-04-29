// components/top-section/top-section.tsx
import Image from 'next/image';

export default function TopSection() {
  return (
    <section style={{ position: 'relative', backgroundColor: '#ffffff' }}>
      {/* Première rangée : barre d'outils (logo + icônes + bouton) */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        {/* Logo + texte */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Image src="/Container.png" alt="ZOO PLANET logo" width={40} height={40} style={{ objectFit: 'contain' }} />
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', lineHeight: '16px', letterSpacing: '0.6px', textTransform: 'uppercase' }}>
            ZooPlanet Shop
          </span>
        </div>

        {/* Icônes + bouton */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '1.2rem', cursor: 'pointer' }}>🔍</span>
          <span style={{ fontSize: '1.2rem', cursor: 'pointer' }}>👤</span>
          <button
            style={{
              backgroundColor: '#F48120',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 32px',
              fontWeight: 'bold',
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: '0px 1px 2px rgba(0,0,0,0.1)',
            }}
          >
            Add Product
          </button>
        </div>
      </div>

      {/* Deuxième rangée : fond flou + textes superposés centrés */}
      <div style={{ position: 'relative', width: '100%', minHeight: '400px', overflow: 'hidden' }}>
        {/* Image de fond floue */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          <Image
            src="/Premium organic pet supplies arrangement.png"
            alt="Background"
            fill
            style={{ objectFit: 'cover', opacity: 0.8 }}
            priority
          />
        </div>

        {/* Contenu textuel superposé (centré horizontalement) */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem 4rem', textAlign: 'center' }}>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(2rem, 6vw, 60px)',
              lineHeight: 'clamp(2rem, 6vw, 60px)',
              letterSpacing: '-1.5px',
              color: '#1B1C1C',
              marginBottom: '1rem',
            }}
          >
            Control Your<br />Product Catalog
          </h1>

          {/* Trait orange centré */}
          <div style={{ width: '60px', height: '4px', backgroundColor: '#F48120', borderRadius: '9999px', margin: '0 auto 1rem auto' }} />

        
        </div>
      </div>
    </section>
  );
}