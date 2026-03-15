import React from 'react'
import './HourlyForecast.css'
import { useTranslation } from "react-i18next"

interface HourlyWeatherIcon {
  icon: string
}

interface HourlyWeather {
  dt: number
  temp: number
  pop: number
  rain?: number
  weather: HourlyWeatherIcon[]
}

interface OneCallWeatherData {
  timezone_offset: number
  hourly: HourlyWeather[]
}

interface Props {
  oneCallWeatherData: OneCallWeatherData
}

const HourlyForecast = ({ oneCallWeatherData }: Props) => {

  const { t } = useTranslation()
  const timezone = oneCallWeatherData.timezone_offset

  const formatUTCTime = (timestamp: number, offset: number): string => {
    const date = new Date((timestamp + offset) * 1000)
    const hours = String(date.getUTCHours()).padStart(2, '0')
    const minutes = String(date.getUTCMinutes()).padStart(2, '0')
    return `${hours}:${minutes}`
  }

  return (
    <div className="hourly-weather">

      <div className="container-hourly">
        <p className="container-hourly_header">{t("Hourly Forecast")}</p>

        <div className="hourly-scroll">

          {oneCallWeatherData.hourly.slice(0, 24).map((elementHourly, index) => (

            <div className="scrollBox" key={index}>

              <p className="scrollTime">
                {index === 0
                  ? t("Now")
                  : formatUTCTime(elementHourly.dt, timezone)}
              </p>

              <div className="scrollIconWeather">

                <img
                  className="scrollIcon-gif"
                  src={`Weather-icons/${elementHourly.weather[0].icon}.svg`}
                  alt="weather icon"
                />

                <p className="hourly-pop">
                  {elementHourly.rain === undefined
                    ? ''
                    : `${(elementHourly.pop * 100).toFixed()}%`}
                </p>

              </div>

              <p className="scrollTemperatur">
                {Math.round(elementHourly.temp)}°
              </p>

            </div>

          ))}

        </div>
      </div>

    </div>
  )
}

export default HourlyForecast