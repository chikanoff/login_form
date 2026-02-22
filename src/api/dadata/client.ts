import axios from 'axios';

const DADATA_API_URL = 'https://suggestions.dadata.ru/suggestions/api/4_1/rs';
const DADATA_API_TOKEN = import.meta.env.VITE_DADATA_API_TOKEN as string;

export const dadataClient = axios.create({
  baseURL: DADATA_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Token ${DADATA_API_TOKEN}`,
  },
});