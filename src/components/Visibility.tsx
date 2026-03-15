import React from 'react';
import './Visibility.css';
import { useTranslation } from "react-i18next"; 

interface VisibilityProps {
  weatherData: {
    visibility: number; // видимость в метрах
  }
}

const Visibility: React.FC<VisibilityProps> = ({ weatherData }) => {
  const { t } = useTranslation();

  const visibilityInKm = (weatherData.visibility / 1000).toFixed(); // Преобразуем видимость в километры

  const getVisibilityOpinion = (visibilityKm: string) => {
    const vis = parseFloat(visibilityKm); // Преобразуем строку в число
    if (vis >= 10) {
      return t("It's perfectly clear right now");
    } else if (vis >= 6) {
      return t("Good visibility");
    } else if (vis >= 4) {
      return t("Fair visibility");
    } else if (vis >= 2) {
      return t("Poor visibility");
    } else {
      return t("Very poor visibility");
    }
  };

  return (
    <div className="container-visibility">
      <span className="info-header">{t("Visibility")}</span>
      <br/>
      <br/>
      <p className='visibality-par'>{visibilityInKm} {t("km")}</p>
      <span>{getVisibilityOpinion(visibilityInKm)}</span> 
    </div>
  );
};

export default Visibility;