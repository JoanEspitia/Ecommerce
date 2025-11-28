import React, { useEffect, useState } from 'react';

export default function ProductForm({ editingProduct, setEditingProduct, setProducts }) {
  const API_URL = import.meta.env.API_URL || 'http://localhost:4000/api';

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // cuando cambia editingProduct, rellenar el formulario
  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name || '');
      setPrice(editingProduct.price?.toString() || '');
      setImage(editingProduct.image || '');
      setCategory(editingProduct.category || '');
      setError(null);
    } else {
      // limpiar si no hay edición
      setName('');
      setPrice('');
      setImage('');
      setCategory('');
      setError(null);
    }
  }, [editingProduct]);

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  const validate = () => {
    if (!name.trim()) return 'Nombre requerido';
    if (!price || Number.isNaN(Number(price)) || Number(price) < 0) return 'Precio inválido';
    return null;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        name: name.trim(),
        price: Number(price),
        image: image.trim(),
        category: category.trim() || 'General',
      };

      let res, data;

      if (editingProduct && (editingProduct._id || editingProduct.id)) {
        const id = editingProduct._id || editingProduct.id;
        res = await fetch(`${API_URL}/products/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify(payload),
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Error actualizando producto');

        // actualizar lista en estado padre
        setProducts(prev => prev.map(p => (p._id === id || p.id === id ? data : p)));
        setEditingProduct(null);
      } else {
        res = await fetch(`${API_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...authHeaders },
          body: JSON.stringify(payload),
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Error creando producto');

        // añadir nuevo producto arriba
        setProducts(prev => [data, ...prev]);
        // limpiar formulario para nuevo ingreso
        setName('');
        setPrice('');
        setImage('');
        setCategory('');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error en la petición');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!editingProduct) return;
    const confirmDelete = confirm('¿Eliminar este producto?');
    if (!confirmDelete) return;

    setLoading(true);
    setError(null);

    try {
      const id = editingProduct._id || editingProduct.id;
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: { ...authHeaders },
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.message || 'Error eliminando producto');
      }

      setProducts(prev => prev.filter(p => !(p._id === id || p.id === id)));
      setEditingProduct(null);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error eliminando producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="mb-8 p-4 bg-white rounded shadow" onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold mb-2">
        {editingProduct ? 'Editar producto' : 'Crear producto'}
      </h3>

      {error && <div className="text-red-600 mb-2">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <input
          className="border p-2 rounded col-span-2"
          placeholder="Nombre"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Precio"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Categoría"
          value={category}
          onChange={e => setCategory(e.target.value)}
        />
        <input
          className="border p-2 rounded col-span-1 md:col-span-4"
          placeholder="URL de imagen (opcional)"
          value={image}
          onChange={e => setImage(e.target.value)}
        />
      </div>

      <div className="flex gap-2 mt-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          {loading ? 'Guardando...' : editingProduct ? 'Actualizar' : 'Crear'}
        </button>

        {editingProduct && (
          <>
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              disabled={loading}
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              {loading ? 'Eliminando...' : 'Eliminar'}
            </button>
          </>
        )}
      </div>
    </form>
  );
}