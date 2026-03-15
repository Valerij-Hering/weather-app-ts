import React, { useState } from 'react';
import './Alert.css'
import { useTranslation } from "react-i18next";


const ConfirmAlert = ({header, message, caseDiscription, btnName, type, onConfirm, onCancel, duration = 5000 }) => {
    const [showAlert, setShowAlert] = useState(true);

    const { t } = useTranslation();


    // Функция для выбора иконки в зависимости от типа алерта
    const getIcon = () => {
        switch (type) {
            case 'success':
                return <div><svg className='feather feather-check-circl' xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" ><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" className="svg-success-1"></path><polyline points="22 4 12 14.01 9 11.01" className="svg-success-2"></polyline></svg></div>;
            case 'error':
                return <div><svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x-circle"><circle cx="12" cy="12" r="10" className="svg-error-1"></circle><line x1="15" y1="9" x2="9" y2="15" className="svg-error-2"></line><line x1="9" y1="9" x2="15" y2="15" className="svg-error-3"></line></svg></div>;
            case 'warning':
                return <div><svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-alert-circle"><circle cx="12" cy="12" r="10" className="svg-info-1"></circle><line x1="12" y1="8" x2="12" y2="12" className="svg-info-2"></line><line x1="12" y1="16" x2="12.01" y2="16" className="svg-info-3"></line></svg></div>;
            case 'info':
            return <div><svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-info"><circle cx="12" cy="12" r="10" className="svg-info-1"></circle><line x1="12" y1="16" x2="12" y2="12" className="svg-info-2"></line><line x1="12" y1="8" x2="12.01" y2="8" className="svg-info-3"></line></svg></div>;
            case 'help':
            return <div><svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-help-circle"><circle cx="12" cy="12" r="10" className="svg-help-1"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" className="svg-help-2"></path><line x1="12" y1="17" x2="12.01" y2="17" className="svg-help-3"></line></svg></div>;
        default:
            return null;
        }
    };


    const alertClass = `conteiner_confirmAlert ${type}`;

    return (
        <>
        {showAlert && (
            <div className='section_confirmAlert'>
                <div className={alertClass} data-aos="zoom-in">
                    {/* <div className='confirmAlert_box_top'>
                        <p className="confirmAlert_boxTop_par">{caseDiscription}</p>
                        <button className="confirmAlert_topBtn_close" onClick={onCancel}><ion-icon name="close"></ion-icon></button>
                    </div> */}

                    <div className="confirmAlert_box_context">
                        {getIcon()}
                        <p className="confirmAlert_header">{header}</p>
                        <p className="confirmAlert_par">{message}</p>
                    </div>

                    <div className='confirmAlert_box_btn'>
                        <button className="confirmAlert_btn_ok" onClick={onConfirm}>{btnName}</button>
                        <button className="confirmAlert_btn_close" onClick={onCancel}>{t("CLOSE")}</button>
                    </div>
                </div>
            </div>
        )}
        </>
    );
};

export default ConfirmAlert;
