// components/product-list/product-list.tsx
import ProductCard from '../product-card/product-card';

const productData = [
  {
    id: 1,
    name: 'Ancient Grain Bison Blend',
    description: 'Easily sourced bison blended with organic quinoa and sprouted barley.',
    price: 89.0,
    badge: 'WELCOME' as const,
    imageSrc: '/Dog Bowl (3).png',
  },
  {
    id: 2,
    name: 'Launderer Oat Grooming Set',
    description: 'Calming launderer and nourishing oat extract for a spa-like bath experience.',
    price: 45.5,
    badge: 'NEW ARRIVAL' as const,
    imageSrc: '/Organic Pet Food (1).png',
  },
  {
    id: 3,
    name: 'Elevated Ceramic Oasis',
    description: 'Minimalist elevated design for improved digestion and posture during meals.',
    price: 62.0,
    badge: 'HIGHLY STUDIO' as const,
    imageSrc: '/Dog Bowl (3).png',   // tu peux remplacer si tu as une 3e image
  },
];

export default function ProductList() {
  return (
    <section style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>Our Products</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem',
        }}
      >
        {productData.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}