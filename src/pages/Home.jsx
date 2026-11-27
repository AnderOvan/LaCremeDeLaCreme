// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.png';

export const Home = () => {
  return (
    <div style={{ backgroundColor: '#0D0D11', color: '#F5F5F8' }}>
      {/* Hero Section con imagen de fondo a pantalla completa */}
      <section
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '82vh',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: `linear-gradient(90deg, rgba(13, 13, 17, 0.94) 0%, rgba(13, 13, 17, 0.72) 55%, rgba(13, 13, 17, 0.35) 100%), url(${heroImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderBottom: '1px solid #2A2A35',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '4rem 2rem',
          }}
        >
          <div style={{ maxWidth: '620px' }}>
            <span
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(255, 59, 0, 0.15)',
                border: '1px solid rgba(255, 59, 0, 0.4)',
                color: '#FF8800',
                padding: '0.35rem 0.9rem',
                borderRadius: '999px',
                textTransform: 'uppercase',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                letterSpacing: '1.2px',
              }}
            >
              🔥 Energía Pura a tu Puerta · 24/7
            </span>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                fontWeight: '900',
                color: '#F5F5F8',
                marginTop: '1rem',
                marginBottom: '1rem',
                lineHeight: '1.08',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.6)',
              }}
            >
              Distribución de Gas con{' '}
              <span style={{ color: '#FF3B00' }}>Potencia Volcánica</span>
            </h1>

            <p
              style={{
                color: '#D4D4DC',
                fontSize: '1.15rem',
                lineHeight: '1.6',
                marginBottom: '2.2rem',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.7)',
              }}
            >
              Pide tus cilindros de 5kg, 11kg, 15kg o 45kg con despacho expreso
              a domicilio. Garantía de peso exacto y máxima seguridad
              certificada SEC.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link
                to="/productos"
                style={{
                  backgroundColor: '#FF3B00',
                  color: '#FFFFFF',
                  padding: '0.95rem 2rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  boxShadow: '0 8px 24px rgba(255, 59, 0, 0.35)',
                }}
              >
                Pedir Gas Ahora
              </Link>

              <Link
                to="/nosotros"
                style={{
                  backgroundColor: 'rgba(24, 24, 30, 0.85)',
                  border: '1px solid #3A3A48',
                  color: '#F5F5F8',
                  padding: '0.95rem 2rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '1rem',
                }}
              >
                Ver Cobertura
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Franja rápida de ventajas */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2.5rem 2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}
      >
        <div style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>⚡</div>
          <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.1rem' }}>Despacho Expreso</h3>
          <p style={{ margin: 0, color: '#A0A0AB', fontSize: '0.9rem' }}>
            Entrega rápida en menos de 45 minutos en Santiago y alrededores.
          </p>
        </div>

        <div style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>🛡️</div>
          <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.1rem' }}>Certificación SEC</h3>
          <p style={{ margin: 0, color: '#A0A0AB', fontSize: '0.9rem' }}>
            Cilindros inspeccionados, sellados y con válvula de seguridad garantizada.
          </p>
        </div>

        <div style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>📦</div>
          <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.1rem' }}>Stock en Tiempo Real</h3>
          <p style={{ margin: 0, color: '#A0A0AB', fontSize: '0.9rem' }}>
            Consulta disponibilidad inmediata y reserva tu cilindro en segundos.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;