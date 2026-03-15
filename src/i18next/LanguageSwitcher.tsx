// LanguageSwitcher.tsx
import React, { useState } from "react";
import { useTranslation } from "react-i18next"; 
import ruIcon from '../Images/ru.png';
import deIcon from '../Images/de.png';
import enIcon from '../Images/en.png';
import './LanguageSwitcher.css';

const LanguageSwitcher: React.FC = () => {
    const [box, setBox] = useState<boolean>(false);
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng: "en" | "de" | "ru") => {
        i18n.changeLanguage(lng);
    };

    const showBox = () => setBox(true);
    const closeBox = () => setBox(false);

    const flagMap: Record<string, string> = {
        ru: ruIcon,
        de: deIcon,
        en: enIcon
    };

    return (
        <div className="language-container" onMouseLeave={closeBox}>
            <div className="language-change-btn" onClick={showBox}>
                <img 
                    className="flag-image" 
                    src={flagMap[i18n.language] || enIcon} 
                    width={20} 
                    alt="flag" 
                />
                {/* <span>{i18n.language === 'ru' ? 'Русский (RU)' : i18n.language === 'de' ? 'Deutsch (DE)' : 'English (US)'}</span> */}
                <ion-icon name="chevron-down-outline"></ion-icon>
            </div>

            <ul className={box ? "language-box-active" : "language-box"} onMouseLeave={closeBox}>
                <li 
                    className={i18n.language === 'en' ? "language-selected" : "language"} 
                    onClick={() => { changeLanguage("en"); closeBox(); }}
                >
                    <span>{t("English")}</span> <ion-icon name="checkmark"></ion-icon>
                </li>
                <li 
                    className={i18n.language === 'de' ? "language-selected" : "language"} 
                    onClick={() => { changeLanguage("de"); closeBox(); }}
                >
                    <span>{t("German")}</span> <ion-icon name="checkmark"></ion-icon>
                </li>
                <li 
                    className={i18n.language === 'ru' ? "language-selected" : "language"} 
                    onClick={() => { changeLanguage("ru"); closeBox(); }}
                >
                    <span>{t("Russian")}</span> <ion-icon name="checkmark"></ion-icon>
                </li>
            </ul>
        </div>
    );
};

export default LanguageSwitcher;