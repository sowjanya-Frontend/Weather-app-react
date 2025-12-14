import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.min.css"
import App from './App.jsx'
import { WeatherSearch } from './weather-app-react/weather-search.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WeatherSearch />
  </StrictMode>,
)
