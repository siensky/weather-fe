export type City = {
  id: string;
  name: string;
};

export type WeatherData = {
  city?: string;
  temp?: number;
  icon?: string;
  uv?: number;
  wind?: number;
  sensation?: number;
  cityId?: string;
  temperatureC?: number;
  feelsLikeC?: number;
  windKph?: number;
  precipAmountMm?: number;
  precipType?: string;
  uvIndex?: number;
  weatherEmoji?: string;
  updatedAt?: string;
};