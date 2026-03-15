import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, LayersControl, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-fullscreen'
import 'leaflet-fullscreen/dist/leaflet.fullscreen.css'
import L from 'leaflet'
import locationIcon from '../Images/location.svg'
import './Map.css'
import { useTranslation } from "react-i18next"

import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const customMarkerIcon = new L.Icon({
  iconUrl: locationIcon,
  iconSize: [35, 41],
  iconAnchor: [17, 41],
  popupAnchor: [1, -34],
  shadowUrl: markerShadow,
  shadowSize: [53, 37],
})

const { BaseLayer, Overlay } = LayersControl

interface WeatherMain {
  temp: number
  temp_min: number
  temp_max: number
}

interface WeatherDescription {
  description: string
  icon: string
}

interface WeatherCoord {
  lat: number
  lon: number
}

interface WeatherData {
  coord: WeatherCoord
  main: WeatherMain
  weather: WeatherDescription[]
}

interface MapProps {
  weatherData: WeatherData
  apiKey: string
}

interface MapControlProps {
  position: [number, number]
}

const MapControl = ({ position }: MapControlProps) => {

  const map = useMap()
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)

  useEffect(() => {

    const updateFullscreenStatus = () => {

      const fullscreenActive =
        (map as any)._container.classList.contains('leaflet-fullscreen-on')

      setIsFullscreen(fullscreenActive)

      map.dragging[fullscreenActive ? 'enable' : 'disable']()
      map.scrollWheelZoom[fullscreenActive ? 'enable' : 'disable']()

      if (!fullscreenActive) {
        map.setView(position, 10)
      }

    }

    map.on('fullscreenchange', updateFullscreenStatus)
    updateFullscreenStatus()

    return () => {
      map.off('fullscreenchange', updateFullscreenStatus)
    }

  }, [map, position])

  return null
}

const Map = ({ weatherData, apiKey }: MapProps) => {

  const { t } = useTranslation()

  if (!weatherData || !weatherData.coord) {
    return <div>Loading map...</div>
  }

  const position: [number, number] = [
    weatherData.coord.lat,
    weatherData.coord.lon
  ]

  const capitalizeWords = (text: string): string => {
    return text.charAt(0).toUpperCase() + text.slice(1)
  }

  return (

    <MapContainer
      center={position}
      zoom={10}
      className="map-container"
      fullscreenControl={true}
      scrollWheelZoom={false}
    >

      <MapControl position={position} />

      <LayersControl position="topright">

        <BaseLayer checked name={t("Map")}>
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">Carto</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
        </BaseLayer>

        <Overlay name={t("Wind Layer")}>
          <TileLayer
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
            url={`https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${apiKey}`}
            opacity={0.5}
          />
        </Overlay>

        <Overlay name={t("Temperature Layer")}>
          <TileLayer
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
            url={`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${apiKey}`}
            opacity={0.5}
          />
        </Overlay>

        <Overlay name={t("Precipitation Layer")}>
          <TileLayer
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
            url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${apiKey}`}
            opacity={0.5}
          />
        </Overlay>

      </LayersControl>

      <Marker position={position} icon={customMarkerIcon}>

        <Popup>

          <div className='container-map-general-info'>

            <div className='container-map-info-country'>

              <img
                className='container-map-info-icon'
                src={`Weather-icons-map/${weatherData.weather[0].icon}.svg`}
                alt='icon'
              />

              <p>
                <span>{weatherData.main.temp.toFixed()}°C</span>
              </p>

            </div>

            <p className='container-map-info-content'>
              {t("Weather")}:
              <span> {capitalizeWords(weatherData.weather[0].description)}</span>
            </p>

            <p className='container-map-info-content'>
              {t("Min")}:
              <span> {weatherData.main.temp_min.toFixed()}° | </span>
              {t("Max")}:
              <span> {weatherData.main.temp_max.toFixed()}°</span>
            </p>

          </div>

        </Popup>

      </Marker>

    </MapContainer>
  )
}

export default Map