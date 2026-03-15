import './PressureScale.css'
import { useTranslation } from "react-i18next"

interface WeatherMain {
  pressure: number
}

interface WeatherData {
  main: WeatherMain
}

interface Props {
  weatherData: WeatherData
}

const PressureScale = ({ weatherData }: Props) => {

  const { t } = useTranslation()

  const pressure: number = weatherData.main.pressure

  const getArrowRotation = (pressure: number): number => {
    const minPressure = 950
    const maxPressure = 1050
    const minAngle = 30
    const maxAngle = 110

    const angle =
      ((pressure - minPressure) / (maxPressure - minPressure)) *
        (maxAngle - minAngle) +
      minAngle

    return angle
  }

  const rotation = getArrowRotation(pressure)

  return (
    <div className="section-pressure">

      <p className="info-header">{t("Pressure")}</p>

      <div className='pressure-contaier'>

        <div
          className='pressure-arow'
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div className='pressure-arow-visible'></div>
        </div>

        <div className="pressure-info-box">
          <span>{pressure}</span>
          <span className="span-hPa">{t("hPa")}</span>
        </div>

        <div className="pressure-info-box-lowHeigh">
          <span>{t("Low")}</span>
          <span>{t("High")}</span>
        </div>

      </div>

    </div>
  )
}

export default PressureScale