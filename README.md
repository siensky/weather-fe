# Weather Frontend

Simple weather frontend built with React + TypeScript + Vite.

## What it does

- Search cities
- Select a city
- Show current weather for that city
- Toggle between Celsius and Fahrenheit

## API used

- `GET /api/v1/cities/search?q=...`
- `GET /api/v1/weather/current/:cityId`

In development, API calls are proxied by Vite to `http://localhost:3000`.

## Run locally

1. Install dependencies:
   - `npm install`
2. Start the app:
   - `npm run dev`
3. Build for production:
   - `npm run build`

## Seed data

A ready import file exists at:

- `current_weather_seed.json`

Import this into MongoDB Compass collection:

- `weather_db.current_weather`
