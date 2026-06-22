# Weather App


A clean and modern **Weather Dashboard** built with vanilla JavaScript and AJAX to demonstrate API integration, asynchronous programming, and responsive design skills.

> **Note**: This is a **portfolio project** and not intended for production use. It fetches real-time weather data from the [OpenWeatherMap API](https://openweathermap.org/).

### 🌐 [Visit Demo](https://sara-jafari-developer.github.io/weather-info/)

## ✨ Features

- **Real-time Weather Search** by city name
- **Current Weather Display** including:
  - Temperature (in Celsius)
  - Weather condition description
  - Weather icon
  - Humidity percentage
  - Wind speed
- **Keyboard Support** (Press Enter to search)
- **Loading States & Error Handling** (invalid city, network issues, etc.)
- **Responsive Design** with glassmorphism UI
- **Clean & Modern Interface**

## 🛠️ Technologies Used

- **HTML5** & **CSS3**
- **Bootstrap 5** (for layout and components)
- **Vanilla JavaScript (ES6+)**
- **Fetch API** for asynchronous requests
- **OpenWeatherMap API** (Geocoding + Weather endpoints)
- **Glassmorphism** design with backdrop blur effects

## 🎨 Design Highlights

- Dark theme with vibrant gradient orbs
- Glassmorphic weather card with backdrop-filter
- Smooth user interactions and disabled states during API calls
- Responsive layout optimized for all screen sizes
- Professional typography and visual hierarchy


## 🛠️ Installation & Setup

**Clone the repository**
```bash
git clone https://github.com/sara.jafari.developer/weather-info.git

cd weather-app
```
#### Open the project
- Open index.html in your browser
- Recommended: Use Live Server extension in VS Code

#### API Key
- The project uses a public API key for demonstration. For personal use, you can get your own free API key from [OpenWeatherMap API](https://openweathermap.org/).

## 📁 Project Structure
```bash
weather-app/
├── index.html
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css
│   │   └── style.css
│   │── js/
│   │   └── app.js
│   └── images/
│       └── github.png
└── README.md
```
## 🔧 Key JavaScript Functionalities

- Asynchronous data fetching using fetch()
- Two-step API process: Geocoding → Weather data
- Input validation and error message display
- Temperature conversion from Kelvin to Celsius
- Dynamic UI updates (weather icon, details, etc.)
- Button and input state management during loading

## 📋 API Endpoints Used

- Geocoding: http://api.openweathermap.org/geo/1.0/direct
- Current Weather: https://api.openweathermap.org/data/2.5/weather

## 🎯 Future Enhancements (Potential)

- 5-day weather forecast
- User location detection (Geolocation API)
- Temperature unit toggle (°C / °F)
- Search history
- Favorite cities
- Dark/Light mode

## 👨‍💻 Author
### Sara Jafari
- Front-end Developer

- GitHub: @sara.jafari.developer

Made with ❤️ as part of front-end development practice and portfolio showcase.

Thank you for checking out the project! Feel free to explore the code or provide feedback.