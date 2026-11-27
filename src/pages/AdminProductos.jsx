// src/pages/AdminProductos.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const AdminProductos = () => {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [imagenUrl, setImagenUrl] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const sesion = JSON.parse(localStorage.getItem('sesion') || 'null');

  const cargarProductos = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/productos');
      if (res.ok) {
        const data = await res.json();
        setProductos(data);
      }
    } catch (error) {
      setMensaje('⚠️ No se pudieron cargar los productos desde el backend.');
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const manejarSesionExpirada = (status) => {
    if (status === 401 || status === 403) {
      localStorage.removeItem('sesion');
      alert('Tu sesión expiró o no tienes permisos de administrador.');
      navigate('/login');
      return true;
    }
    return false;
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!nombre || !precio || stock === '') {
      setMensaje('⚠️ Completa nombre, precio y stock.');
      return;
    }

    const url = editandoId
      ? `http://localhost:8080/api/productos/${editandoId}`
      : 'http://localhost:8080/api/productos';
    const method = editandoId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sesion?.token}`,
        },
        body: JSON.stringify({
          nombre,
          precio: Number(precio),
          stock: Number(stock),
          imagenUrl: imagenUrl.trim() || null,
        }),
      });

      if (manejarSesionExpirada(res.status)) return;

      if (res.ok) {
        setMensaje(editandoId ? '✅ Producto actualizado.' : '✅ Producto creado.');
        setNombre('');
        setPrecio('');
        setStock('');
        setImagenUrl('');
        setEditandoId(null);
        cargarProductos();
      } else {
        setMensaje('❌ Error al guardar el producto.');
      }
    } catch (error) {
      setMensaje('⚠️ Error de red al conectar con el servidor.');
    }
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setNombre(prod.nombre);
    setPrecio(prod.precio);
    setStock(prod.stock);
    setImagenUrl(prod.imagenUrl || '');
    setMensaje('');
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;

    try {
      const res = await fetch(`http://localhost:8080/api/productos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${sesion?.token}`,
        },
      });

      if (manejarSesionExpirada(res.status)) return;

      if (res.ok) {
        setMensaje('🗑️ Producto eliminado.');
        cargarProductos();
      } else {
        setMensaje('❌ No se pudo eliminar el producto.');
      }
    } catch (error) {
      setMensaje('⚠️ Error de red al eliminar.');
    }
  };

  const inputStyle = {
    padding: '0.65rem',
    backgroundColor: '#0D0D11',
    border: '1px solid #2A2A35',
    color: '#F5F5F8',
    borderRadius: '6px',
    flex: '1',
    minWidth: '160px',
  };

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1000px', margin: '0 auto', color: '#F5F5F8' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>
          Panel Admin · <span style={{ color: '#FF3B00' }}>Productos</span>
        </h2>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <Link to="/admin/productos" style={{ padding: '0.5rem 1rem', backgroundColor: '#FF3B00', color: '#FFF', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' }}>
            Productos
          </Link>
          <Link to="/admin/usuarios" style={{ padding: '0.5rem 1rem', backgroundColor: '#18181E', border: '1px solid #2A2A35', color: '#F5F5F8', borderRadius: '6px', textDecoration: 'none' }}>
            Usuarios
          </Link>
        </div>
      </div>

      {mensaje && (
        <p style={{ color: '#FF8800', marginBottom: '1rem', fontSize: '0.95rem' }}>{mensaje}</p>
      )}

      <form onSubmit={handleGuardar} style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Nombre (ej. Cilindro 15kg)"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={inputStyle}
        />
        <input
          type="number"
          placeholder="Precio ($)"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          style={inputStyle}
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="URL de foto (https://... o /images/gas.png)"
          value={imagenUrl}
          onChange={(e) => setImagenUrl(e.target.value)}
          style={{ ...inputStyle, flex: '2', minWidth: '240px' }}
        />
        <button type="submit" style={{ padding: '0.65rem 1.5rem', backgroundColor: '#FF3B00', color: '#FFF', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
          {editandoId ? 'Actualizar' : 'Agregar'}
        </button>
        {editandoId && (
          <button
            type="button"
            onClick={() => { setEditandoId(null); setNombre(''); setPrecio(''); setStock(''); setImagenUrl(''); }}
            style={{ padding: '0.65rem 1rem', backgroundColor: '#2A2A35', color: '#F5F5F8', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Cancelar
          </button>
        )}
      </form>

      <div style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', borderRadius: '12px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2A2A35', color: '#A0A0AB' }}>
              <th style={{ padding: '1rem' }}>Foto</th>
              <th style={{ padding: '1rem' }}>Nombre</th>
              <th style={{ padding: '1rem' }}>Precio</th>
              <th style={{ padding: '1rem' }}>Stock</th>
              <th style={{ padding: '1rem' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: '1.5rem', textAlign: 'center', color: '#A0A0AB' }}>
                  No hay productos registrados o el backend está apagado.
                </td>
              </tr>
            ) : (
              productos.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #2A2A35' }}>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    {p.imagenUrl ? (
                      <img src={p.imagenUrl} alt={p.nombre} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #2A2A35' }} />
                    ) : (
                      <span style={{ fontSize: '1.4rem' }}>🔥</span>
                    )}
                  </td>
                  <td style={{ padding: '1rem' }}>{p.nombre}</td>
                  <td style={{ padding: '1rem' }}>${p.precio}</td>
                  <td style={{ padding: '1rem' }}>{p.stock}</td>
                  <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handleEditar(p)} style={{ padding: '0.4rem 0.8rem', backgroundColor: '#2A2A35', color: '#F5F5F8', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                      Editar
                    </button>
                    <button onClick={() => handleEliminar(p.id)} style={{ padding: '0.4rem 0.8rem', backgroundColor: '#8B0000', color: '#FFF', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                      Eliminar
                    </button>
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

export default AdminProductos;