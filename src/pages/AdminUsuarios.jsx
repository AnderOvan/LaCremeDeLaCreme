// src/pages/AdminUsuarios.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const AdminUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const sesion = JSON.parse(localStorage.getItem('sesion') || 'null');

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/usuarios', {
          headers: {
            'Authorization': `Bearer ${sesion?.token}`,
          },
        });

        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('sesion');
          navigate('/login');
          return;
        }

        if (res.ok) {
          const data = await res.json();
          setUsuarios(data);
        } else {
          setMensaje('❌ No se pudo obtener la lista de usuarios.');
        }
      } catch (error) {
        setMensaje('⚠️ Error de conexión con el servidor.');
      }
    };

    cargarUsuarios();
  }, [navigate, sesion?.token]);

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '960px', margin: '0 auto', color: '#F5F5F8' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>
          Panel Admin · <span style={{ color: '#FF3B00' }}>Usuarios</span>
        </h2>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <Link to="/admin/productos" style={{ padding: '0.5rem 1rem', backgroundColor: '#18181E', border: '1px solid #2A2A35', color: '#F5F5F8', borderRadius: '6px', textDecoration: 'none' }}>
            Productos
          </Link>
          <Link to="/admin/usuarios" style={{ padding: '0.5rem 1rem', backgroundColor: '#FF3B00', color: '#FFF', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' }}>
            Usuarios
          </Link>
        </div>
      </div>

      {mensaje && (
        <p style={{ color: '#FF8800', marginBottom: '1rem', fontSize: '0.95rem' }}>{mensaje}</p>
      )}

      <div style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', borderRadius: '12px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2A2A35', color: '#A0A0AB' }}>
              <th style={{ padding: '1rem' }}>ID</th>
              <th style={{ padding: '1rem' }}>Nombre</th>
              <th style={{ padding: '1rem' }}>Correo</th>
              <th style={{ padding: '1rem' }}>Rol</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: '1.5rem', textAlign: 'center', color: '#A0A0AB' }}>
                  No hay usuarios cargados o el backend está apagado.
                </td>
              </tr>
            ) : (
              usuarios.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid #2A2A35' }}>
                  <td style={{ padding: '1rem' }}>{u.id}</td>
                  <td style={{ padding: '1rem' }}>{u.nombre || 'Sin nombre'}</td>
                  <td style={{ padding: '1rem' }}>{u.correo || u.email}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      backgroundColor: u.rol === 'ADMIN' ? '#FF3B00' : '#2A2A35',
                      color: '#FFF'
                    }}>
                      {u.rol}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsuarios;