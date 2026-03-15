import React from 'react';
import './WindScale.css';
import { useTranslation } from "react-i18next";

// Типы данных
interface HourlyWeather {
  wind_deg: number;
  wind_speed: number;
  wind_gust: number;
}

interface OneCallWeatherData {
  hourly: HourlyWeather[];
}

interface WindScaleProps {
  oneCallWeatherData: OneCallWeatherData;
}

const WindScale: React.FC<WindScaleProps> = ({ oneCallWeatherData }) => {
  const { t } = useTranslation();

  // Функция для определения направления ветра
  const getWindDirection = (deg: number | undefined): string => {
    if (deg === null || deg === undefined) return t('N/A');
    if (deg >= 337.5 || deg < 22.5) return t('N');   // Север
    if (deg >= 22.5 && deg < 67.5) return t('NE');   // Северо-восток
    if (deg >= 67.5 && deg < 112.5) return t('E');   // Восток
    if (deg >= 112.5 && deg < 157.5) return t('SE'); // Юго-восток
    if (deg >= 157.5 && deg < 202.5) return t('S');  // Юг
    if (deg >= 202.5 && deg < 247.5) return t('SW'); // Юго-запад
    if (deg >= 247.5 && deg < 292.5) return t('W');  // Запад
    if (deg >= 292.5 && deg < 337.5) return t('NW'); // Северо-запад
    return t('N/A');
  };

  const wind = oneCallWeatherData.hourly[0];
  const windDirection = getWindDirection(wind.wind_deg);

  return (
    <div className='wind-container'>
      <p className="info-header">{t("Wind")}</p>
      <div className="wind-subcontainer">
        <div className='windInfo-box'>
          <p>{t("Speed")}: <span>{wind.wind_speed.toFixed(1)} {t("m/s")}</span></p>
          <hr/>
          <p>{t("Gust")}: <span>{wind.wind_gust.toFixed(1)} {t("m/s")}</span></p>
        </div>

        <div className="kompas">
          <div className='kompas-point'>{windDirection}</div>
          <div className="arow" style={{ transform: `rotate(${wind.wind_deg || 0}deg)` }}>
            <div className='arow1'>
              <ion-icon name="navigate"></ion-icon>
            </div>
          </div>
          <span className='kompas-n'>{t("N")}</span>
          <span className='kompas-e'>{t("W")}</span>
          <span className='kompas-w'>{t("E")}</span>
          <span className='kompas-s'>{t("S")}</span>
        </div>
      </div>
    </div>
  );
};

export default WindScale;