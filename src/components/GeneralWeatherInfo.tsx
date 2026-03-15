import './GeneralWeatherInfo.css'
import { useTranslation } from "react-i18next"

interface WeatherMain {
  temp: number
  temp_min: number
  temp_max: number
  feels_like: number
  humidity: number
  pressure: number
}

interface WeatherDescription {
  description: string
  icon: string
}

interface WeatherData {
  name: string
  main: WeatherMain
  weather: WeatherDescription[]
}

interface HourlyWeather {
  wind_deg: number
  wind_speed: number
}

interface CurrentWeather {
  uvi: number
}

interface OneCallWeatherData {
  hourly: HourlyWeather[]
  current: CurrentWeather
}

interface Props {
  weatherData: WeatherData
  oneCallWeatherData: OneCallWeatherData
}

const GeneralWeatherInfo = ({ weatherData, oneCallWeatherData }: Props) => {

  const { t } = useTranslation()

  function getWindDirection(deg: number): string {
    if (deg >= 337.5 || deg < 22.5) return t('N')
    if (deg >= 22.5 && deg < 67.5) return t('NE')
    if (deg >= 67.5 && deg < 112.5) return t('E')
    if (deg >= 112.5 && deg < 157.5) return t('SE')
    if (deg >= 157.5 && deg < 202.5) return t('S')
    if (deg >= 202.5 && deg < 247.5) return t('SW')
    if (deg >= 247.5 && deg < 292.5) return t('W')
    if (deg >= 292.5 && deg < 337.5) return t('NW')

    return ''
  }

  const windDirection = getWindDirection(oneCallWeatherData.hourly[0].wind_deg)

  function capitalizeWords(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1)
  }

  const description = weatherData.weather[0].description
  const capitalizedDescription = capitalizeWords(description)

  return (
    <div className="weather-info">

      <div className='weather-info-box1'>
        <img
          className='weather-icon-header'
          src={`weather-icons-header/${weatherData.weather[0].icon}.svg`}
          alt='icon'
        />

        <p className="weather-info-temp">
          {Math.round(weatherData.main.temp)}°
        </p>

        <p className="weather-info-discr description">
          {capitalizedDescription}
        </p>

        <p className="weather-info-discr">
          {t("Min")}: {weatherData.main.temp_min.toFixed()}° - {t("Max")}: {weatherData.main.temp_max.toFixed()}°
        </p>
      </div>

      <hr />

      <div className='weather-info-box2'>
        <div>

          <p className="weather-info-city">{weatherData.name}</p>

          <p className="weather-info-discr">
            <b>{t("UV-Index")}:</b> {oneCallWeatherData.current.uvi.toFixed()}
          </p>

          <p className="weather-info-discr">
            <b>{t("Feels like")}:</b> {Math.round(weatherData.main.feels_like)}°
          </p>

          <p className="weather-info-discr">
            <b>{t("Humidity")}:</b> {weatherData.main.humidity}%
          </p>

          <p className="weather-info-discr">
            <b>{t("Wind")}:</b> {oneCallWeatherData.hourly[0].wind_speed.toFixed(1)} {t("m/s")}, {windDirection}
          </p>

          <p className="weather-info-discr">
            <b>{t("Pressure")}:</b> {weatherData.main.pressure} {t("hPa")}
          </p>

        </div>
      </div>

    </div>
  )
}

export default GeneralWeatherInfo