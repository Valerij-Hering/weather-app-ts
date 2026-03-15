// App.tsx
import { useEffect, useState, FormEvent } from 'react';
import './App.css';
import InputSearch from './components/InputSearch';
import GeneralWeatherInfo from './components/GeneralWeatherInfo';
import SmoothedLineChart from './components/SmoothedLineChart';
import Map from './components/Map';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import WindScale from './components/WindScale';
import PressureScale from './components/PressureScale';
import UvIndex from './components/UvIndex';
import Visibility from './components/Visibility';
import SunsetSunrise from './components/SunsetSunrise';
import { useTranslation } from "react-i18next";
import { useAlert } from './components/Alert/AlertContext';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init();

// Интерфейсы для данных погоды
interface Coord {
  lat: number;
  lon: number;
}

interface WeatherData {
  coord: Coord;
  [key: string]: any; // Остальные поля из API
}

interface OneCallWeatherData {
  daily: any[];
  hourly: any[];
  [key: string]: any;
}

interface Coords {
  lat: number;
  lon: number;
}

function App() {
  const URL_ONE = 'https://api.openweathermap.org/data/2.5/';
  const URL_TWO = 'https://api.openweathermap.org/data/3.0/';
  const MY_KEY = '6b9f15577ef5c811ae35044127a9dda3';

  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState<string>('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [oneCallWeatherData, setOneCallWeatherData] = useState<OneCallWeatherData | null>(null);
  const [currentCoords, setCurrentCoords] = useState<Coords | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [menu, setMenu] = useState<'map' | 'chart'>('map');
  const [isGeolocation, setIsGeolocation] = useState<boolean>(true);
  const { showConfirm, showAlert, showTopAlert } = useAlert();
  const [inputAlert, setInputAlert] = useState<boolean>(false);

  // Функция получения погоды
  const getWeather = async (lat?: number, lon?: number, city?: string) => {
    setIsLoading(true);
    try {
      let response: Response;
      let data: WeatherData;

      if (city) {
        response = await fetch(`${URL_ONE}weather?q=${city}&units=metric&appid=${MY_KEY}&lang=${i18n.language}`);
        data = await response.json();
        setCurrentCoords({ lat: data.coord.lat, lon: data.coord.lon });
      } else if (lat !== undefined && lon !== undefined) {
        response = await fetch(`${URL_ONE}weather?lat=${lat}&lon=${lon}&units=metric&appid=${MY_KEY}&lang=${i18n.language}`);
        data = await response.json();
        setCurrentCoords({ lat, lon });
      } else {
        throw new Error("No coordinates or city provided");
      }

      setWeatherData(data);

      const responseTwo = await fetch(`${URL_TWO}onecall?lat=${data.coord.lat}&lon=${data.coord.lon}&exclude=&units=metric&appid=${MY_KEY}&lang=${i18n.language}`);
      const dataTwo: OneCallWeatherData = await responseTwo.json();
      setOneCallWeatherData(dataTwo);

    } catch (error) {
      showConfirm(
        t('The city is not found'),
        t('You should check the spelling of the city.'),
        'Information',
        t('OK'),
        'error',
      );
      console.error('Error fetching weather data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Геолокация
  const fetchWeatherByGeolocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeather(latitude, longitude);
        setIsGeolocation(true);
      },
      (error) => {
        console.error('Error getting geolocation:', error);
        getWeather(undefined, undefined, 'London');
        setIsGeolocation(false);
      }
    );
  };

  // Обновление при смене языка
  useEffect(() => {
    if (currentCoords) {
      getWeather(currentCoords.lat, currentCoords.lon);
    } else {
      fetchWeatherByGeolocation();
    }
  }, [i18n.language]);

  const finalSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedSearch = search.trim().replace(/\s+/g, ' ');

    if (cleanedSearch === '') {
      if (window.innerWidth < 500) {
        setInputAlert(true);
      } else {
        showTopAlert(t("Please enter the city!"), 'warning');
      }
      return;
    }

    getWeather(undefined, undefined, cleanedSearch);
    setSearch('');
  };

  // Голосовой ввод
  const [recognition] = useState<SpeechRecognition | null>(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    return SpeechRecognition ? new SpeechRecognition() : null;
  });
  const [isListening, setIsListening] = useState<boolean>(false);

  const handleVoiceInput = () => {
    setSearch('');
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setSearch((prev) => `${prev} ${transcript}`.trim());
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event: any) => console.error('Error in recognition:', event.error);
  }, [recognition]);

  // Тема
  useEffect(() => {
    const savedTheme = (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    setTheme(savedTheme);
    document.body.className = savedTheme === 'light' ? '' : 'dark-theme';
  }, []);

  const toggleTheme = () => {
    const newTheme: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.className = newTheme === 'light' ? '' : 'dark-theme';
  };

  useEffect(() => {
    const timer = setTimeout(() => setInputAlert(false), 2500);
    return () => clearTimeout(timer);
  }, [inputAlert]);

  return (
    <div className='weather-app'>
      {isLoading ? (
        <svg viewBox="25 25 50 50" className="container">
          <circle cx="50" cy="50" r="20" className="loader"></circle>
        </svg>
      ) : (
        <>
          <div className='container-generalWeatherInfo-inputSearch'>
            <GeneralWeatherInfo
              weatherData={weatherData}
              oneCallWeatherData={oneCallWeatherData}
            />
            <InputSearch
              search={search}
              setSearch={setSearch}
              finalSearch={finalSearch}
              toggleTheme={toggleTheme}
              theme={theme}
              menu={menu}
              setMenu={setMenu}
              isListening={isListening}
              handleVoiceInput={handleVoiceInput}
              inputAlert={inputAlert}
              setInputAlert={setInputAlert}
            />
          </div>
          <div className='container-hourly-dailyForecast'>
            <div className='box-TemperatureChart_HourlyForecast'>
              <div className='container-hourly_weather_chart'>
                <p>{menu === 'chart' ? t('Weather Change Chart') : t('World Map')}</p>
                {menu === 'chart' ? (
                  <SmoothedLineChart oneCallWeatherData={oneCallWeatherData} />
                ) : (
                  <Map weatherData={weatherData} apiKey={MY_KEY} />
                )}
              </div>
              <HourlyForecast oneCallWeatherData={oneCallWeatherData} />
            </div>
            <DailyForecast oneCallWeatherData={oneCallWeatherData} />
          </div>
          <div className='section-wind_pressure'>
            <WindScale oneCallWeatherData={oneCallWeatherData} />
            <PressureScale weatherData={weatherData} />
            <UvIndex oneCallWeatherData={oneCallWeatherData} />
            <Visibility weatherData={weatherData} />
            <SunsetSunrise weatherData={weatherData} oneCallWeatherData={oneCallWeatherData} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;