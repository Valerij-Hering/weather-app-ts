import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import "./WeatherChart.css";
import { useTranslation } from "react-i18next";

// Интерфейсы для props
interface DailyWeather {
  dt: number;
  temp: {
    day: number;
    min: number;
    max: number;
  };
}

interface OneCallWeatherData {
  daily: DailyWeather[];
}

interface WeatherChartProps {
  oneCallWeatherData: OneCallWeatherData;
  weatherData?: any; // Если нужен, можно типизировать точнее
}

interface ChartData {
  date: string;
  tempDaily: number;
}

const WeatherChart: React.FC<WeatherChartProps> = ({ oneCallWeatherData }) => {
  const { t, i18n } = useTranslation();

  if (!oneCallWeatherData || !oneCallWeatherData.daily) {
    return <div>Loading chart...</div>;
  }

  // Формируем данные для прогноза на 8 дней
  const chartData: ChartData[] = oneCallWeatherData.daily.slice(0, 8).map((day) => ({
    date: new Date(day.dt * 1000).toLocaleDateString(i18n.language, { weekday: "short" }),
    tempDaily: Number(day.temp.day.toFixed()),
  }));

  return (
    <div
      className="weatherChart"
      style={{ width: "100%", maxWidth: "350px", margin: "0 auto", backgroundColor: "#f8fafc", padding: "0px" }}
    >
      <ResponsiveContainer width="100%" height={100}>
        <AreaChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorDaily" x1="0" y1="0" x2="0" y2="100%">
              <stop offset="0%" stopColor="rgb(27, 171, 254)" stopOpacity={0.5} />
              <stop offset="100%" stopColor="rgb(27, 171, 254)" stopOpacity={0.5} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "#46556e", fontSize: 9, fontWeight: 700 }} axisLine={{ stroke: "#888" }} tickLine={{ stroke: "#888" }} />
          <YAxis
            domain={['auto', 'auto']}
            unit="°"
            tick={{ fill: "#46556e", fontSize: 9, fontWeight: 700 }}
            axisLine={{ stroke: "#888" }}
            tickLine={{ stroke: "#888" }}
          />
          <Tooltip contentStyle={{ backgroundColor: "#fff", borderRadius: "4px", border: "1px solid #ccc" }} position={{ y: -50 }} />

          <Area
            type="monotone"
            dataKey="tempDaily"
            stroke="rgb(27, 171, 254)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorDaily)"
            name={t("Temperature")}
            baseValue="dataMin"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;