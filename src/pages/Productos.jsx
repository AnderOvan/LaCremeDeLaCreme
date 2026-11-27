// src/pages/Productos.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const IMAGEN_RESPALDO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='240' viewBox='0 0 400 240'><rect width='400' height='240' fill='%23121217'/><circle cx='200' cy='110' r='44' fill='%23FF3B00' fill-opacity='0.15'/><text x='200' y='122' font-size='42' text-anchor='middle' fill='%23FF3B00'>🔥</text><text x='200' y='178' font-family='sans-serif' font-size='14' text-anchor='middle' fill='%23A0A0AB'>Cilindro Vulkania Gas</text></svg>";

export const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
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
      setMensaje('⚠️ No se pudieron cargar los productos. Revisa la conexión con el backend.');
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const agregarAlCarrito = (producto) => {
    if (producto.stock <= 0) return;

    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        if (existe.cantidad >= producto.stock) {
          setMensaje(`⚠️ No hay más stock disponible para ${producto.nombre}.`);
          return prev;
        }
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    setMensaje('');
  };

  const quitarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const handleConfirmarPedido = async () => {
    if (carrito.length === 0) return;

    if (!sesion?.token) {
      setMensaje('⚠️ Debes iniciar sesión para realizar un pedido.');
      setTimeout(() => navigate('/login'), 1200);
      return;
    }

    const payload = {
      items: carrito.map((item) => ({
        productoId: item.id,
        cantidad: item.cantidad
      }))
    };

    try {
      const res = await fetch('http://localhost:8080/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sesion.token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('sesion');
        setMensaje('⚠️ Sesión expirada. Vuelve a iniciar sesión.');
        navigate('/login');
        return;
      }

      if (res.ok) {
        setMensaje('🔥 ¡Pedido realizado con éxito! Stock actualizado.');
        setCarrito([]);
        cargarProductos();
      } else {
        const errText = await res.text();
        setMensaje(`❌ Error al procesar pedido: ${errText || 'Stock insuficiente'}`);
      }
    } catch (error) {
      setMensaje('⚠️ Error de conexión al enviar el pedido.');
    }
  };

  return (
    <div style={{ backgroundColor: '#0D0D11', color: '#F5F5F8', minHeight: '70vh', padding: '3rem 1.5rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          Catálogo <span style={{ color: '#FF3B00' }}>Vulkania Gas</span>
        </h2>
        <p style={{ color: '#A0A0AB', marginBottom: '2rem' }}>
          Selecciona tus cilindros o recargas disponibles en stock.
        </p>

        {mensaje && (
          <div style={{ backgroundColor: '#18181E', border: '1px solid #FF8800', color: '#FF8800', padding: '0.8rem 1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            {mensaje}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
          {/* Grilla de Productos */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.2rem' }}>
            {productos.length === 0 ? (
              <p style={{ color: '#A0A0AB' }}>Cargando productos o sin registros en base de datos...</p>
            ) : (
              productos.map((prod) => (
                <div
                  key={prod.id}
                  style={{
                    backgroundColor: '#18181E',
                    border: '1px solid #2A2A35',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ width: '100%', height: '160px', backgroundColor: '#121217', overflow: 'hidden' }}>
                      <img
                        src={prod.imagenUrl || IMAGEN_RESPALDO}
                        alt={prod.nombre}
                        onError={(e) => { e.currentTarget.src = IMAGEN_RESPALDO; }}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>

                    <div style={{ padding: '1.2rem 1.4rem 0.5rem' }}>
                      <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.15rem' }}>{prod.nombre}</h3>
                      <p style={{ color: '#FF3B00', fontSize: '1.3rem', fontWeight: 'bold', margin: '0.4rem 0' }}>
                        ${prod.precio}
                      </p>
                      <p style={{ color: prod.stock > 0 ? '#A0A0AB' : '#FF4D4D', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        {prod.stock > 0 ? `Stock disponible: ${prod.stock}` : 'Agotado'}
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: '0 1.4rem 1.4rem' }}>
                    <button
                      onClick={() => agregarAlCarrito(prod)}
                      disabled={prod.stock <= 0}
                      style={{
                        width: '100%',
                        padding: '0.7rem',
                        backgroundColor: prod.stock > 0 ? '#FF3B00' : '#2A2A35',
                        color: prod.stock > 0 ? '#FFFFFF' : '#777',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: 'bold',
                        cursor: prod.stock > 0 ? 'pointer' : 'not-allowed'
                      }}
                    >
                      {prod.stock > 0 ? 'Agregar al pedido' : 'Sin stock'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Resumen del Pedido (Carrito) */}
          <div style={{ backgroundColor: '#18181E', border: '1px solid #2A2A35', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ marginTop: 0, borderBottom: '1px solid #2A2A35', paddingBottom: '0.8rem' }}>
              Tu Pedido ({carrito.reduce((acc, i) => acc + i.cantidad, 0)})
            </h3>

            {carrito.length === 0 ? (
              <p style={{ color: '#A0A0AB', fontSize: '0.9rem' }}>Aún no has agregado productos.</p>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.2rem' }}>
                  {carrito.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                      <div>
                        <strong>{item.nombre}</strong>
                        <div style={{ color: '#A0A0AB' }}>
                          {item.cantidad} x ${item.precio}
                        </div>
                      </div>
                      <button
                        onClick={() => quitarDelCarrito(item.id)}
                        style={{ backgroundColor: 'transparent', border: '1px solid #2A2A35', color: '#FF4D4D', borderRadius: '4px', padding: '0.2rem 0.5rem', cursor: 'pointer' }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid #2A2A35', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '1.2rem' }}>
                  <span>Total:</span>
                  <span style={{ color: '#FF3B00' }}>${total}</span>
                </div>

                <button
                  onClick={handleConfirmarPedido}
                  style={{
                    width: '100%',
                    padding: '0.8rem',
                    backgroundColor: '#FF3B00',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Confirmar Compra
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Productos;