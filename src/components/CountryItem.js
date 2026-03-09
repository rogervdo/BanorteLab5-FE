import React from 'react';
import './CountryItem.css';

function CountryItem({ country, onEdit, onDelete }) {
  return (
    <div className="country-item">
      <div className="country-info">
        <h3 className="country-name">{country.name}</h3>
        <div className="country-details">
          {country.capital && (
            <p>
              <strong>Capital:</strong> {country.capital}
            </p>
          )}
          {country.currency && (
            <p>
              <strong>Moneda:</strong> {country.currency}
            </p>
          )}
        </div>
      </div>
      <div className="country-actions">
        <button onClick={() => onEdit(country)} className="btn-edit">
          Editar
        </button>
        <button onClick={() => onDelete(country.id)} className="btn-delete">
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default CountryItem;
