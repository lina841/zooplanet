// components/middle-section/middle-section.tsx
import Image from 'next/image';

const productsData = [
  // Ligne 1
  {
    id: 1,
    badge: 'ORGANIC',
    brand: 'WILD FRONTIER',
    rating: 4.9,
    title: 'Ancient Grain Bison Blend',
    description: 'Sustainably sourced bison blended with organic quinoa and sprouted barley.',
    price: '89.00 DT',
    imageCol: 1, // colonne 1
  },
  {
    id: 2,
    badge: 'NEW ARRIVAL',
    brand: 'BOTANICAL CARE',
    rating: 5.0,
    title: 'Lavender Oat Grooming Set',
    description: 'Calming lavender and nourishing oat extract for a spa-like bath experience.',
    price: '45.50 DT',
    imageCol: 2, // colonne 2
  },
  {
    id: 3,
    badge: 'ECO-FRIENDLY',
    brand: 'HABITAT STUDIO',
    rating: 4.8,
    title: 'Elevated Ceramic Oasis',
    description: 'Minimalist elevated design for improved digestion and posture during meals.',
    price: '62.00 DT',
    imageCol: 3, // colonne 3
  },
  // Ligne 2 (mêmes produits)
  {
    id: 4,
    badge: 'ORGANIC',
    brand: 'WILD FRONTIER',
    rating: 4.9,
    title: 'Ancient Grain Bison Blend',
    description: 'Sustainably sourced bison blended with organic quinoa and sprouted barley.',
    price: '89.00 DT',
    imageCol: 1,
  },
  {
    id: 5,
    badge: 'NEW ARRIVAL',
    brand: 'BOTANICAL CARE',
    rating: 5.0,
    title: 'Lavender Oat Grooming Set',
    description: 'Calming lavender and nourishing oat extract for a spa-like bath experience.',
    price: '45.50 DT',
    imageCol: 2,
  },
  {
    id: 6,
    badge: 'ECO-FRIENDLY',
    brand: 'HABITAT STUDIO',
    rating: 4.8,
    title: 'Elevated Ceramic Oasis',
    description: 'Minimalist elevated design for improved digestion and posture during meals.',
    price: '62.00 DT',
    imageCol: 3,
  },
];

// Map des images par colonne
const columnImage = {
  1: '/Organic Pet Food (1).png',
  2: '/Background (1).png',
  3: '/Dog Bowl (3).png',
};

export default function MiddleSection() {
  return (
    <section style={{ maxWidth: '1200px', margin: '3rem auto', padding: '0 1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
        {/* ===== COLONNE GAUCHE ===== */}
        <aside>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>📦</span> {/* Icône produit */}
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '17px', lineHeight: '24px', letterSpacing: '1px', color: '#F48221' }}>Products</span>
              </div>
            </li>
            <li style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>🗂️</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: '17px', lineHeight: '24px', letterSpacing: '1px', color: '#2D2D2D' }}>Categories</span>
              </div>
            </li>
            <li style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>📋</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: '17px', lineHeight: '24px', letterSpacing: '1px', color: '#2D2D2D' }}>Orders</span>
              </div>
            </li>
            <li style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>👥</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: '17px', lineHeight: '24px', letterSpacing: '1px', color: '#2D2D2D' }}>Users</span>
              </div>
            </li>
            <li style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>⚙️</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: '17px', lineHeight: '24px', letterSpacing: '1px', color: '#2D2D2D' }}>Settings</span>
              </div>
            </li>
            <li style={{ marginTop: '3rem' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: 0 }}>
                <span>🚪</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', lineHeight: '24px', color: '#d32f2f' }}>Sign out</span>
              </button>
            </li>
          </ul>
        </aside>

        {/* ===== COLONNE DROITE ===== */}
        <div>
          {/* Grille produit 3x2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            {productsData.map((product) => (
              <article key={product.id} style={{ border: '1px solid #eaeaea', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#fff' }}>
                {/* Image selon la colonne */}
                <div style={{ position: 'relative', height: '140px', backgroundColor: '#f5f5f5' }}>
                  <Image
                    src={columnImage[product.imageCol as keyof typeof columnImage]}
                    alt={product.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>{product.badge}</span>
                    <span style={{ fontSize: '0.8rem', color: '#F48221' }}>★ {product.rating}</span>
                  </div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold', margin: '0.25rem 0' }}>{product.brand}</h4>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, margin: '0.25rem 0' }}>{product.title}</p>
                  <p style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.3 }}>{product.description}</p>
                  <p style={{ fontSize: '1rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{product.price}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination horizontale */}
          <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '1rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <span style={{ margin: '0 0.5rem', cursor: 'pointer' }}>1</span> |
            <span style={{ margin: '0 0.5rem', cursor: 'pointer' }}>2</span> |
            <span style={{ margin: '0 0.5rem', cursor: 'pointer' }}>3</span> |
            <span style={{ margin: '0 0.5rem', cursor: 'pointer' }}>...</span> |
            <span style={{ margin: '0 0.5rem', cursor: 'pointer' }}>14</span>
          </div>
        </div>
      </div>
    </section>
  );
}