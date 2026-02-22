import axios from 'axios';
import type { DadataSuggestResponse } from '../../types/api/dadata';
import { dadataClient } from './client';

export const fetchPartyByInn = async (inn: string): Promise<DadataSuggestResponse> => {
  try {
    const { data } = await dadataClient.post<DadataSuggestResponse>('/findById/party', {
      query: inn,
      count: 1,
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (!error.response) {
        throw new Error('Нет соединения с сервером. Проверьте интернет.');
      }
      if (error.response.status === 403) {
        throw new Error('Недействительный API-токен Dadata.');
      }
      if (error.response.status === 404) {
        throw new Error('Компания с таким ИНН не найдена');
      }
      throw new Error(`Ошибка сервера Dadata: ${error.response.status}`);
    }
    throw error;
  }
};
