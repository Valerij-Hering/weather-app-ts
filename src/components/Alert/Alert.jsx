import React, { useState, useEffect } from 'react';
import './Alert.css'
import { CloseIcon } from '../../assets/CloseIcon';

import { ErrorIcon } from '../../assets/ErrorIcon';
import { WarningIcon } from '../../assets/WarningIcon';
import { InfoIcon } from '../../assets/InfoIcon';
import { SuccessIcon } from '../../assets/SuccessIcon';



const Alert = ({ message, type, duration = 3000 }) => {
  const [showAlert, setShowAlert] = useState(true);

  const [isHiding, setIsHiding] = useState(false);

  const closeAlert = () => {
    setShowAlert(false);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHiding(true); // Запускаем анимацию исчезновения
    }, duration);

    return () => clearTimeout(timer); // Очищаем таймеры
  }, [duration]);

  // Функция для выбора иконки в зависимости от типа алерта
  const getIcon = () => {
    switch (type) {
      case 'success':
        return  <div className='alert-box'>
                  <SuccessIcon width="33" height="33" color="white"/>
                </div>;
      case 'error':
        return  <div className='alert-box'>
                  <ErrorIcon width="33" height="33" color="white"/>
                </div>; 
      case 'warning':
        return  <div className='alert-box'>
                  <WarningIcon width="33" height="33" color="white"/>
                </div>;
        case 'info':
            return  <div className='alert-box'>
                      <InfoIcon width="33" height="33" color="white"/>
                    </div>;
      default:
        return null;
    }
  };

  const alertClass = `conteiner_alert ${type} ${isHiding ? 'hide' : 'show'}`;

  return (
    <>
      {showAlert && (
        <div className={alertClass}>
            {getIcon()} {/* Динамическая иконка */}
            <hr/>
            <span> {message}</span>
            <button className='alert_btnCloset' onClick={closeAlert}>
              <CloseIcon color='white' width='20' height='20'/>
            </button>
        </div>
      )}
    </>
  );
};

export default Alert;