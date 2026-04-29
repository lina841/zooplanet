// components/footer/footer.tsx
import React from 'react';
import Image from 'next/image';
export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#f8f9fa', marginTop: '4rem', padding: '2rem 1rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Première rangée : 4 colonnes */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Colonne 1 : logo + description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Image src="/Container.png" alt="ZOO PLANET" width={40} height={40} />
              <h3 style={{ margin: 0 }}>ZOO PLANET</h3>
            </div>
            <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.4 }}>
              The Organic Curator for your beloved companions.<br />
              Dedicated to quality, health, and design-led pet wellness.
            </p>
          </div>

          {/* Colonne 2 : Explore */}
          <div>
            <h4 style={{ marginBottom: '1rem' }}>Explore</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Explore</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Pet Supplies</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>New Arrivals</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Expert Advice</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Company */}
          <div>
            <h4 style={{ marginBottom: '1rem' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>About Us</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Sustainability</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Contact</a></li>
            </ul>
          </div>

          {/* Colonne 4 : Support */}
          <div>
            <h4 style={{ marginBottom: '1rem' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Customer Service</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Privacy Policy</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Shipping</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ textDecoration: 'none', color: '#555' }}>Returns</a></li>
            </ul>
          </div>
        </div>

        {/* Séparateur horizontal */}
        <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '1rem 0' }} />

        {/* Deuxième rangée : copyright / adresse */}
        <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#777', paddingBottom: '1rem' }}>
          © 2026 ZooPlanet. The Organic Curator for your beloved companions.
        </div>
      </div>
    </footer>
  );
}