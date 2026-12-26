import { ColorType, type IChartApi } from 'lightweight-charts'

// Updating colors on the chart keeps the current zoom, cursor and selected period.
export function followTheme(chart: IChartApi) {
  const update = () => {
    const style = getComputedStyle(document.body)
    const color = (name:string) => style.getPropertyValue(name).trim()
    const line = color('--line')
    chart.applyOptions({
      layout: {
        background: { type: ColorType.Solid, color: color('--bg') },
        textColor: color('--dim'),
        fontFamily: style.fontFamily,
        fontSize: 12,
      },
      grid: { horzLines: { color: line }, vertLines: { color: line } },
    })
  }
  update()
  const observer = new MutationObserver(update)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
