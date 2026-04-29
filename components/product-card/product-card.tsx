// components/product-card/product-card.tsx
import Image from 'next/image';
import React from 'react';

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  badge?: 'WELCOME' | 'NEW ARRIVAL' | 'HIGHLY STUDIO' | null;
  imageSrc: string;
}

export default function ProductCard({ name, description, price, badge, imageSrc }: ProductCardProps) {
  return (
    <article
      style={{
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'transform 0.2s ease',
        backgroundColor: '#fff',
      }}
    >
      <div style={{ position: 'relative', height: '220px', backgroundColor: '#f5f5f5' }}>
        <Image src={imageSrc} alt={name} fill style={{ objectFit: 'cover' }} />
      </div>
      <div style={{ padding: '1rem' }}>
        {badge && (
          <span
            style={{
              display: 'inline-block',
              backgroundColor: badge === 'WELCOME' ? '#2c7a4d' : badge === 'NEW ARRIVAL' ? '#d97706' : '#7c3aed',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 'bold',
              padding: '0.2rem 0.6rem',
              borderRadius: '20px',
              marginBottom: '0.5rem',
            }}
          >
            {badge}
          </span>
        )}
        <h3 style={{ margin: '0.5rem 0', fontSize: '1.2rem' }}>{name}</h3>
        <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.4 }}>{description}</p>
        <p style={{ fontWeight: 'bold', fontSize: '1.3rem', marginTop: '0.5rem' }}>{price.toFixed(2)} DT</p>
      </div>
    </article>
  );
}