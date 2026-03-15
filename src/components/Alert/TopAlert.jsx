import React, { useState, useEffect } from 'react';
import soundTopAlert from './sound-topAlert.mp3';
import './Alert.css'


const TopAlert = ({ message, type, duration = 5000 }) => {
    const [showTopAlert, setShowTopAlert] = useState(true);
    const [isHiding, setIsHiding] = useState(false);

    useEffect(() => {
      // Проигрываем звук при показе уведомления
      const audio = new Audio(soundTopAlert);
      audio.play().catch((error) => {
        console.error("Failed to play the sound:", error);
      });
  
      const timer = setTimeout(() => {
        setIsHiding(true); // Запускаем анимацию исчезновения
      }, duration);
  
      return () => clearTimeout(timer);
    }, [duration]);
  
    const closeTopAlert = () => {
      setShowTopAlert(false);
    }

  // Функция для выбора иконки в зависимости от типа алерта
  const getIcon = () => {
    switch (type) {
        case 'success':
            return <div className='alertTop_icon' ><ion-icon name="checkmark-circle"></ion-icon></div>;
        case 'error':
            return <div className='alertTop_icon'><ion-icon name="close-circle"></ion-icon></div>;
        case 'warning':
            return <div className='alertTop_icon'>
                    <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 24 24">
                      <path fill-rule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v5a1 1 0 1 0 2 0V8Zm-1 7a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H12Z" clip-rule="evenodd"/>
                    </svg>
            </div>;
        case 'info':
        return <div className='alertTop_icon'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="white" fillRule="evenodd" d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11s11-4.925 11-11S18.075 1 12 1Zm1 6a1 1 0 1 0-2 0v6a1 1 0 1 0 2 0V7Zm0 9.5a1 1 0 1 0-2 0v.5a1 1 0 1 0 2 0v-.5Z" clipRule="evenodd"/></svg>
              </div>;
    default:
        return null;
    }
};


  const alertClass = `conteiner_topAlert ${type} ${isHiding ? 'hide' : 'show'}`;

  return (
    <div>
      {showTopAlert && (
            <div className={alertClass}>
              {getIcon()} 
              <p className='topAlert_message'>{message}</p>
              <button className="topAlert_btnClose" onClick={closeTopAlert}>
                <ion-icon name="close-outline"></ion-icon>
              </button>
            </div>
      )}
    </div>
  );
}

export default TopAlert