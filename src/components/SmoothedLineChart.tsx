import React, { useEffect } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'
import { useTranslation } from "react-i18next"

interface HourlyWeather {
  dt: number
  temp: number
  weather: {
    icon: string
    description: string
  }[]
}

interface OneCallWeatherData {
  hourly: HourlyWeather[]
  timezone_offset: number
}

interface Props {
  oneCallWeatherData: OneCallWeatherData
}

const SmoothedLineChart = ({ oneCallWeatherData }: Props) => {

  const { t } = useTranslation()
  const weatherHourly = oneCallWeatherData.hourly
  const timezoneOffset = oneCallWeatherData.timezone_offset

  useEffect(() => {

    am4core.useTheme(am4themes_animated)

    const chart = am4core.create('chartdiv', am4charts.XYChart)

    chart.background.fill = am4core.color('#1b2d4a')
    chart.background.fillOpacity = 1

    const chartData = weatherHourly.map(hour => ({
      date: new Date((hour.dt + timezoneOffset) * 1000),
      temperature: Math.round(hour.temp),
      weatherIcon: `Weather-icons/${hour.weather[0].icon}.svg`
    }))

    chart.data = chartData

    const dateAxis = chart.xAxes.push(new am4charts.DateAxis())
    dateAxis.renderer.minGridDistance = 60
    dateAxis.renderer.labels.template.fill = am4core.color('#9ba3af')
    dateAxis.renderer.labels.template.fontSize = 12
    dateAxis.renderer.labels.template.fontWeight = 'bold'
    dateAxis.renderer.labels.template.fontFamily = 'Arial'

    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis())
    valueAxis.title.text = t('Temperature (°C)')
    valueAxis.title.fill = am4core.color('#9ba3af')
    valueAxis.title.fontSize = 14
    valueAxis.renderer.labels.template.fill = am4core.color('#9ba3af')
    valueAxis.renderer.labels.template.fontSize = 12
    valueAxis.renderer.grid.template.stroke = am4core.color('#ffffff13')
    valueAxis.renderer.grid.template.strokeDasharray = '1'
    valueAxis.renderer.grid.template.strokeOpacity = 0.7

    const series = chart.series.push(new am4charts.LineSeries())
    series.dataFields.valueY = 'temperature'
    series.dataFields.dateX = 'date'
    series.name = 'Temperature'
    series.strokeWidth = 3
    series.tensionX = 0.8
    series.stroke = am4core.color('#0678ff')
    series.fill = am4core.color('#0678ff')
    series.fillOpacity = 0.2

    series.tooltipHTML = `
      <div class="container-chart-infoLabel">
        <img src="{weatherIcon}" />
        <p>{valueY}°C</p>
      </div>
    `
    series.tooltip.getFillFromObject = false
    series.tooltip.pointerOrientation = 'vertical'
    series.tooltip.background.fill = am4core.color('#111827')
    series.tooltip.background.stroke = am4core.color('#4b5563')
    series.tooltip.background.cornerRadius = 50
    series.tooltip.label.fill = am4core.color('#fff')

    const cursor = new am4charts.XYCursor()
    chart.cursor = cursor
    chart.cursor.xAxis = dateAxis
    chart.cursor.snapToSeries = series
    chart.cursor.behavior = 'none'
    chart.cursor.lineX.stroke = am4core.color('#ffffff')
    chart.cursor.lineX.strokeWidth = 1
    chart.cursor.lineY.stroke = am4core.color('#ffffff')
    chart.cursor.lineY.strokeWidth = 1
    chart.cursor.lineX.strokeDasharray = '4,4'
    chart.cursor.lineY.strokeDasharray = '4,4'

    chart.padding(10, 10, 10, 10)
    dateAxis.renderer.grid.template.stroke = am4core.color('#9ba3af')
    dateAxis.renderer.grid.template.strokeWidth = 0.5
    dateAxis.renderer.minGridDistance = 40

    return () => {
      chart.dispose()
    }

  }, [weatherHourly, timezoneOffset, t])

  return <div id="chartdiv" style={{ width: '100%', height: '300px' }}></div>
}

export default SmoothedLineChart