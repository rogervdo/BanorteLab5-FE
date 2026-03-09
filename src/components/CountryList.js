import React, { useState, useEffect } from 'react';
import CountryItem from './CountryItem';
import CountryForm from './CountryForm';
import {
  getAllCountries,
  createCountry,
  updateCountry,
  deleteCountry,
} from '../services/api';
import './CountryList.css';

function CountryList() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCountry, setEditingCountry] = useState(null);

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllCountries();
      setCountries(data);
    } catch (err) {
      setError('Error al cargar los países. Verifica que el servidor esté corriendo.');
      console.error('Error loading countries:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingCountry(null);
    setShowForm(true);
  };

  const handleEdit = (country) => {
    setEditingCountry(country);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este país?')) {
      return;
    }

    try {
      await deleteCountry(id);
      await loadCountries();
    } catch (err) {
      alert('Error al eliminar el país');
      console.error('Error deleting country:', err);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingCountry) {
        await updateCountry(editingCountry.id, formData);
      } else {
        await createCountry(formData);
      }
      setShowForm(false);
      setEditingCountry(null);
      await loadCountries();
    } catch (err) {
      alert('Error al guardar el país');
      console.error('Error saving country:', err);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCountry(null);
  };

  if (loading) {
    return (
      <div className="country-list-container">
        <div className="loading">Cargando países...</div>
      </div>
    );
  }

  return (
    <div className="country-list-container">
      <div className="country-list-header">
        <div>
          <h1>Gestión de Países</h1>
          <p className="subtitle">
            Administra y consulta la información de países del sistema.
          </p>
        </div>
        <button onClick={handleCreate} className="btn-add">
          + Agregar País
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={loadCountries} className="btn-retry">
            Reintentar
          </button>
        </div>
      )}

      {!error && countries.length === 0 && (
        <div className="empty-state">
          <p>No hay países registrados.</p>
          <button onClick={handleCreate} className="btn-add">
            Agregar el primer país
          </button>
        </div>
      )}

      {!error && countries.length > 0 && (
        <div className="country-list">
          {countries.map((country) => (
            <CountryItem
              key={country.id}
              country={country}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showForm && (
        <CountryForm
          country={editingCountry}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default CountryList;
