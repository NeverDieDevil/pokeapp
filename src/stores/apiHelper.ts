import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchTypesList = async () => {
  const response = await apiClient.get('/type');
  return response.data.results;
}

export const fetchPokemonsByType = async (type: string) => {
  const response = await apiClient.get(`/type/${type}`);
  return response.data.pokemon;
}

export const fetchPokemonDetails = async (name: string) => {
  const response = await apiClient.get(`/pokemon/${name}`);
  return response.data;
}