import React, { useState, useEffect } from 'react';
import './CountryForm.css';

function CountryForm({ country, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    capital: '',
    currency: '',
  });

  useEffect(() => {
    if (country) {
      setFormData({
        name: country.name || '',
        capital: country.capital || '',
        currency: country.currency || '',
      });
    }
  }, [country]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('El nombre del país es obligatorio');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="country-form-overlay">
      <div className="country-form-modal">
        <h2>{country ? 'Editar País' : 'Agregar Nuevo País'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">
              Nombre del País <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ej. México"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="capital">Capital</label>
            <input
              type="text"
              id="capital"
              name="capital"
              value={formData.capital}
              onChange={handleChange}
              placeholder="Ej. Ciudad de México"
            />
          </div>

          <div className="form-group">
            <label htmlFor="currency">Moneda</label>
            <input
              type="text"
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              placeholder="Ej. Peso Mexicano (MXN)"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn-cancel">
              Cancelar
            </button>
            <button type="submit" className="btn-submit">
              {country ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CountryForm;
