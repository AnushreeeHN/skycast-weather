# 🌤️ SkyCast — Weather Now

A clean, responsive weather app that shows real-time conditions for any city, powered by [WeatherAPI.com](https://www.weatherapi.com/).

## Features

- Search any city and get instant weather data
- Temperature (°C), "feels like" temperature
- Wind speed, direction, and gusts
- Humidity with visual progress bar
- Precipitation, pressure, visibility
- UV index with color-coded bar
- Cloud cover and last-updated timestamp
- Loading spinner and error handling
- Fully responsive, dark-themed UI

## Setup

1. **Clone your repo**
   ```bash
   git clone https://github.com/<your-username>/skycast-weather.git
   cd skycast-weather
   ```

2. **Get an API key**
   - Sign up free at [WeatherAPI.com](https://www.weatherapi.com/)
   - Copy your API key

3. **Add your key**

   Open `config.js` and replace the placeholder:
   ```js
   const WEATHER_API_KEY = "YOUR_API_KEY_HERE";
   ```

4. **Run it**

   Just open `index.html` in your browser, or serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Project Structure

```
skycast-weather/
├── index.html   # Markup
├── style.css    # Styling
├── config.js    # API key (keep out of public repos if possible)
└── main.js      # Fetch + render logic
```

## Notes

- Add `config.js` to `.gitignore` if you don't want your API key visible in a public repo.
- Built as a personal project to practice working with REST APIs and vanilla JS.

## License

MIT
