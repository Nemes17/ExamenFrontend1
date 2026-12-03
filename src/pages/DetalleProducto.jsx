import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { apiDummy } from '../services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function DetalleProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controlador = new AbortController();

    const cargar = async () => {
      try {
        setCargando(true);
        const respuesta = await apiDummy.get(`/products/${id}`, { signal: controlador.signal });
        const p = respuesta.data;
        setProducto({
          id: `dj-${p.id}`,
          titulo: p.title,
          precio: p.price,
          imagen: p.thumbnail,
          categoria: p.category,
          descripcion: p.description,
          stock: p.stock,
        });
        setError(null);
      } catch (err) {
        if (!axios.isCancel(err)) setError('No se pudo cargar el producto. ' + err.message);
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargar();
    return () => controlador.abort();
  }, [id]);

  if (cargando) return <div className="estado estado--cargando">Cargando...</div>;
  if (error) return <div className="estado estado--error">⚠️ {error}</div>;

  return (
    <div className="detalle">
      <img src={producto.imagen} alt={producto.titulo} />
      <h2>{producto.titulo}</h2>
      <p>{producto.descripcion}</p>
      <p>{formatearPrecio(producto.precio)} · Stock: {producto.stock}</p>
      <button type="button" className="btn btn--primario" onClick={() => agregarProducto(producto)}>
        Agregar al carrito
      </button>
      <button type="button" className="btn btn--secundario" onClick={() => navigate(-1)}>
        ← Volver
      </button>
    </div>
  );
}

export default DetalleProducto;