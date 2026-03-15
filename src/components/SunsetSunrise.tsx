import './SunsetSunrise.css'
import { useTranslation } from "react-i18next"
import sunriseIcon from '../Images/sunrise.svg'
import sunsetIcon from '../Images/sunset.svg'

interface DailyWeather {
  sunrise: number
  sunset: number
}

interface OneCallWeatherData {
  timezone_offset: number
  daily: DailyWeather[]
}

interface Props {
  oneCallWeatherData: OneCallWeatherData
}

const SunsetSunrise = ({ oneCallWeatherData }: Props) => {

  const { t } = useTranslation()

  const formatUTCTime = (timestamp: number, offset: number): string => {
    const date = new Date((timestamp + offset) * 1000)
    const hours = String(date.getUTCHours()).padStart(2, '0')
    const minutes = String(date.getUTCMinutes()).padStart(2, '0')
    return `${hours}:${minutes}`
  }

  const currentTimestamp = Math.floor(Date.now() / 1000)
  const localTime = currentTimestamp + oneCallWeatherData.timezone_offset

  const isDay: boolean = localTime >= oneCallWeatherData.daily[0].sunrise && localTime < oneCallWeatherData.daily[0].sunset

  return (
    <div className='container-sunsetSunrise'>
      <span className="info-header">{isDay ? t('Sunset') : t('Sunrise')}</span>
      <br/>
      <br/>
      {isDay ? (
        <div className='subcontainer-sunsetSunrise'>
          <img src={sunsetIcon} alt='icon'/>
          <p>{formatUTCTime(oneCallWeatherData.daily[0].sunset, oneCallWeatherData.timezone_offset)}</p>
        </div>
      ) : (
        <div className='subcontainer-sunsetSunrise'>
          <img src={sunriseIcon} alt='icon'/>
          <p>{formatUTCTime(oneCallWeatherData.daily[0].sunrise, oneCallWeatherData.timezone_offset)}</p>
        </div>
      )}
      {isDay ? (
        <span>{t("Sunrise")}: {formatUTCTime(oneCallWeatherData.daily[1].sunrise, oneCallWeatherData.timezone_offset)}</span>
      ) : (
        <span>{t("Sunset")}: {formatUTCTime(oneCallWeatherData.daily[1].sunset, oneCallWeatherData.timezone_offset)}</span>
      )}
    </div>
  )
}

export default SunsetSunrise