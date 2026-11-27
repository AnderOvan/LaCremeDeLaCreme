// src/components/layout/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const [sesion, setSesion] = useState(() =>
    JSON.parse(localStorage.getItem('sesion') || 'null')
  );
  const navigate = useNavigate();

  useEffect(() => {
    const actualizarSesion = () => {
      setSesion(JSON.parse(localStorage.getItem('sesion') || 'null'));
    };

    window.addEventListener('storage', actualizarSesion);
    return () => window.removeEventListener('storage', actualizarSesion);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('sesion');
    setSesion(null);
    navigate('/login');
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#FF3B00' : '#F5F5F8',
    fontWeight: isActive ? '700' : '500',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.2s ease'
  });

  return (
    <nav style={{ backgroundColor: '#18181E', borderBottom: '1px solid #2A2A35', padding: '1rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.5rem' }}>🌋</span>
          <span style={{ fontSize: '1.3rem', fontWeight: '800', color: '#F5F5F8', letterSpacing: '0.5px' }}>
            VULKANIA <span style={{ color: '#FF3B00' }}>GAS</span>
          </span>
        </Link>

        {/* Links de Navegación */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <NavLink to="/" style={linkStyle}>Inicio</NavLink>
          <NavLink to="/productos" style={linkStyle}>Productos</NavLink>
          <NavLink to="/nosotros" style={linkStyle}>Nosotros</NavLink>
          <NavLink to="/blog" style={linkStyle}>Blog</NavLink>
          <NavLink to="/contacto" style={linkStyle}>Contacto</NavLink>

          {/* Enlace visible solo para ADMIN */}
          {sesion?.rol === 'ADMIN' && (
            <NavLink
              to="/admin/productos"
              style={({ isActive }) => ({
                color: isActive ? '#FFFFFF' : '#FF8800',
                backgroundColor: isActive ? '#FF3B00' : 'rgba(255, 59, 0, 0.15)',
                border: '1px solid #FF3B00',
                padding: '0.35rem 0.75rem',
                borderRadius: '6px',
                fontWeight: '700',
                textDecoration: 'none',
                fontSize: '0.85rem'
              })}
            >
              Panel Admin
            </NavLink>
          )}
        </div>

        {/* Botones de Autenticación / Sesión Activa */}
        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          {sesion ? (
            <>
              <span style={{ color: '#A0A0AB', fontSize: '0.85rem' }}>
                {sesion.nombre || sesion.correo} ({sesion.rol})
              </span>
              <button
                onClick={handleLogout}
                style={{
                  backgroundColor: '#2A2A35',
                  color: '#F5F5F8',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  color: '#F5F5F8',
                  border: '1px solid #2A2A35',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}
              >
                Iniciar Sesión
              </Link>
              <Link
                to="/registro"
                style={{
                  backgroundColor: '#FF3B00',
                  color: '#FFFFFF',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '700'
                }}
              >
                Registrarse
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;