import React, { createContext, useState, useContext, useEffect } from 'react';
import ConfirmAlert from './ConfirmAlert'; // Импортируем алерт с кнопкой
import Alert from './Alert'; // Импортируем обычный алерт
import TopAlert from './TopAlert';

const AlertContext = createContext();

// Хук для использования контекста
export const useAlert = () => useContext(AlertContext);

// Провайдер для алерта
export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]); // Массив для обычных алертов
  const [topAlerts, setTopAlerts] = useState([]); // Массив для верхних алертов
  const [confirmData, setConfirmData] = useState(null);

  // Функция для управления прокруткой
  const manageBodyOverflow = (isHidden) => {
    document.body.style.overflow = isHidden ? 'hidden' : 'auto';
  };

  // Показываем обычный алерт
  const showAlert = (message, type, duration = 4500) => {
    const id = Date.now(); // Уникальный идентификатор алерта
    const newAlert = { id, message, type };
    setAlerts((prev) => [...prev, newAlert]);

    const timer = setTimeout(() => {
      setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, duration);

    return () => clearTimeout(timer);
  };

  // Показываем верхний алерт
  const showTopAlert = (message, type, duration = 6000) => {
    // Удаляем старый алерт с такими же параметрами, если он существует
    setTopAlerts((prev) => 
      prev.filter(
        (alert) =>
          alert.message !== message ||
          alert.type !== type
      )
    );
  
    // Добавляем новый алерт
    const id = Date.now(); // Уникальный идентификатор верхнего алерта
    const newTopAlert = { id, message, type };
    setTopAlerts((prev) => [...prev, newTopAlert]);
  
    // Устанавливаем таймер для удаления алерта
    const timer = setTimeout(() => {
      setTopAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, duration);
  
    return () => clearTimeout(timer);
  };
  

  // Показываем алерт с подтверждением
  const showConfirm = (header, message, caseDescription, btnName, type, onConfirm, onCancel) => {
    setConfirmData({
      header,
      message,
      caseDescription,
      btnName,
      type,
      onConfirm: onConfirm || (() => {}),
      onCancel: onCancel || (() => {}),
    });
  };

  // Управляем состоянием прокрутки при изменении confirmData
  useEffect(() => {
    manageBodyOverflow(confirmData !== null);
  }, [confirmData]);

  // Очищаем все алерты при размонтировании компонента
  useEffect(() => {
    return () => {
      setAlerts([]);
      setTopAlerts([]);
      setConfirmData(null);
    };
  }, []);

  return (
    <AlertContext.Provider value={{ showAlert, showConfirm, showTopAlert }}>
      {children}

      {/* Отображаем все обычные алерты */}
      <div className='alert-list'>
        {alerts.map((alert) => (
          <Alert
            key={alert.id}
            message={alert.message}
            type={alert.type}
          />
        ))}
      </div>

      {/* Отображаем все верхние алерты */}
      <div className="topAlert">
        {topAlerts.map((alert) => (
          <TopAlert
            key={alert.id}
            message={alert.message}
            type={alert.type}
            duration={alert.duration}
          />
        ))}
      </div>

      {/* Алерт с подтверждением */}
      {confirmData && (
        <ConfirmAlert
          header={confirmData.header}
          message={confirmData.message}
          caseDescription={confirmData.caseDescription}
          btnName={confirmData.btnName}
          type={confirmData.type}
          onConfirm={() => {
            confirmData.onConfirm();
            setConfirmData(null); // Скрыть алерт после подтверждения
          }}
          onCancel={() => {
            confirmData.onCancel();
            setConfirmData(null); // Скрыть алерт после отмены
          }}
        />
      )}
    </AlertContext.Provider>
  );
};
