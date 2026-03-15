import React, { useState, useRef } from 'react'
import LanguageSwitcher from '../i18next/LanguageSwitcher'
import "react-simple-keyboard/build/css/index.css"
import './InputSearch.css'
import { useTranslation } from "react-i18next"
import VirtualKeyboard from './VirtualKeyboard'

interface Props {
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
  finalSearch: (e: React.FormEvent<HTMLFormElement>) => void
  toggleTheme: () => void
  theme: string
  menu: string
  setMenu: React.Dispatch<React.SetStateAction<string>>
  handleVoiceInput: () => void
  inputAlert: boolean
}

const InputSearch = ({
  search,
  setSearch,
  finalSearch,
  toggleTheme,
  theme,
  menu,
  setMenu,
  handleVoiceInput,
  inputAlert
}: Props) => {

  const { t } = useTranslation()

  const [showKeyboard, setShowKeyboard] = useState<boolean>(false)

  const submitBtnRef = useRef<HTMLButtonElement | null>(null)

  const toggleKeyboard = (): void => {
    setShowKeyboard(!showKeyboard)
  }

  const handleVirtualKeyboardInput = (updatedText: string): void => {
    setSearch(updatedText)
  }

  return (
    <div className='container-inputSearch'>

      <div className='container-btns'>

        <button
          className={menu === 'chart'
            ? 'btn-change-map_chart-selected'
            : 'btn-change-map_chart'}
          onClick={() => setMenu('chart')}
        >
          <i className="fi fi-ss-chart-histogram"></i>
        </button>

        <button
          className={menu === 'map'
            ? 'btn-change-map_chart-selected'
            : 'btn-change-map_chart'}
          onClick={() => setMenu('map')}
        >
          <i className="fi fi-ss-map-marker"></i>
        </button>

        <button
          className={theme === 'light'
            ? 'theme-toggle'
            : 'theme-toggle-dark'}
          onClick={toggleTheme}
        >
          {theme === 'light'
            ? <i className="fi fi-ss-moon"></i>
            : <i className="fi fi-ss-brightness"></i>}
        </button>

        <LanguageSwitcher />

      </div>

      <div className={inputAlert ? 'Notification-active' : 'Notification'}>
        <p className='Notification-par'>{t('Enter city')}</p>
      </div>

      <form onSubmit={finalSearch}>

        <input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
          value={search}
          placeholder={t('Enter city')}
        />

        <button
          className={search === '' ? 'keyboard-toggle-btn-visible' : 'keyboard-toggle-btn'}
          type="button"
          onClick={toggleKeyboard}
        >
          <i className='far fa-keyboard'></i>
        </button>

        <button
          className={search === '' ? 'microfon-visible' : 'microfon'}
          type="button"
          onClick={handleVoiceInput}
        >
          <i className='fas fa-microphone'></i>
        </button>

        <button
          className={search !== '' ? 'remuveValue-btn-visible' : 'remuveValue-btn'}
          type='button'
          onClick={() => setSearch('')}
        >
          <svg
            className="w-6 h-6 text-gray-800 dark:text-white"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M6 18 17.94 6M18 18 6.06 6"
            />
          </svg>
        </button>

        <button
          className={search !== '' ? 'inputSearch-btn-visible' : 'inputSearch-btn'}
          type="submit"
        >
          {t("Search")}
        </button>

        {showKeyboard && (
          <div className="keyboard-container">

            <button
              className='keyboard-close-btn'
              type="button"
              onClick={toggleKeyboard}
              ref={submitBtnRef}
            >
              <i className='fas fa-times'></i>
            </button>

            <VirtualKeyboard
              onInput={handleVirtualKeyboardInput}
              value={search}
              onEnter={finalSearch}
            />

          </div>
        )}

      </form>

    </div>
  )
}

export default InputSearch