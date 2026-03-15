import './UvIndex.css'
import { useTranslation } from "react-i18next"

interface HourlyWeather {
  uvi: number
}

interface OneCallWeatherData {
  hourly: HourlyWeather[]
}

interface Props {
  oneCallWeatherData: OneCallWeatherData
}

const UvIndex = ({ oneCallWeatherData }: Props) => {

  const { t } = useTranslation()

  const uvIndex: number = oneCallWeatherData.hourly[0].uvi

  const getUvDescription = (uv: number): string => {
    const uvRounded = uv.toFixed()
    const uvValue = Number(uvRounded)
    if (uvValue <= 2) return t('Low')
    if (uvValue >= 3 && uvValue <= 5) return t('Medium')
    if (uvValue > 5) return t('High')
    return t('N/A')
  }

  return (
    <div className="container-uv_index ff">
      <p className="info-header">{t("UV-Index")}</p>
      <br/>

      <input className="uvi-input" type="range" value={uvIndex} min={0} max={10} readOnly/>

      <p className='uv_index-par'>{uvIndex.toFixed()}</p>
      <p className="container-uv_index_description">{t("UV-Index")}: {getUvDescription(uvIndex)}</p>
    </div>
  )
}

export default UvIndex