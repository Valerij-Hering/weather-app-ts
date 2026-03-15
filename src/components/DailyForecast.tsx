import './DailyForecast.css'
import React from 'react'
import { useTranslation } from "react-i18next"

interface WeatherIcon {
  icon: string
}

interface DailyTemp {
  min: number
  max: number
}

interface DailyWeather {
  dt: number
  temp: DailyTemp
  weather: WeatherIcon[]
  pop: number
  rain?: number
}

interface OneCallWeatherData {
  daily: DailyWeather[]
}

interface Props {
  oneCallWeatherData: OneCallWeatherData
}

const DailyForecast: React.FC<Props> = ({ oneCallWeatherData }) => {

  const { t } = useTranslation()

  return (
    <div className="containerDaysWeather">
      <p className='containerDaysWeather-header'>{t("8-day Forecast")}</p>

      <div className='subContainerWeatherHeader'>
        {oneCallWeatherData.daily.map((element, index) => (

          <div key={index} className="subContainerDaysWeather">

            <p className="dayOfTheWeek">
              {index === 0
                ? t("Today")
                : [
                    t("Sunday"),
                    t("Monday"),
                    t("Tuesday"),
                    t("Wednesday"),
                    t("Thursday"),
                    t("Friday"),
                    t("Saturday")
                  ][new Date(element.dt * 1000).getDay()]}
            </p>

            <div className="boxDaily">
              <img
                className="scrollIcon-gif2"
                src={`Weather-icons/${element.weather[0].icon}.svg`}
                alt="weather icon"
              />

              <p className="daily-pop">
                {element.rain === undefined
                  ? ''
                  : `${(element.pop * 100).toFixed()}%`}
              </p>
            </div>

            <p className="DaysWeatheTemperatur">
              <span className='DaysWeatheTemperatur-night-temp'>
                {Math.round(element.temp.min)}° -
              </span>
              <span>{Math.round(element.temp.max)}°</span>
            </p>

          </div>

        ))}
      </div>
    </div>
  )
}

export default DailyForecast