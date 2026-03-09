import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/countries';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getAllCountries = async () => {
  const response = await api.get('/');
  return response.data;
};

export const getCountryById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createCountry = async (countryData) => {
  const response = await api.post('/', countryData);
  return response.data;
};

export const updateCountry = async (id, countryData) => {
  const response = await api.put(`/${id}`, countryData);
  return response.data;
};

export const deleteCountry = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export default api;
