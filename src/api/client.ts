import axios from "axios";
import { BASE_URL } from "../constants/constants";

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const apiEndpoints = {
  citiesSearch: (query: string) => `/cities/search?q=${encodeURIComponent(query)}`,
  currentWeatherByCityId: (cityId: string) => `/weather/current/${cityId}`,
};

export default apiClient;