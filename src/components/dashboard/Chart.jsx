import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import './Chart.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const Chart = ({ data, title }) => {
  if (!data || data.length === 0) {
    return (
      <div className='chart-container'>
        <h4 className='chart-title'>{title}</h4>
        <div className='chart-wrapper'>
          <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>No data available</p>
        </div>
      </div>
    )
  }

  // Extract close prices for the line chart
  const labels = data.map((_, i) => `Day ${i + 1}`)
  const closePrices = data.map(d => d.close)

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Close Price',
        data: closePrices,
        borderColor: '#0066cc',
        backgroundColor: 'rgba(0, 102, 204, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: '#0066cc',
        pointBorderColor: '#fff',
        pointBorderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: '#d1d5db',
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#d1d5db',
        borderColor: '#0066cc',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: '#333333',
          drawBorder: false,
        },
        ticks: {
          color: '#d1d5db',
          font: {
            size: 11,
          },
        },
      },
      x: {
        grid: {
          color: '#333333',
          drawBorder: false,
        },
        ticks: {
          color: '#d1d5db',
          font: {
            size: 11,
          },
          maxTicksLimit: 10,
        },
      },
    },
  }

  return (
    <div className='chart-container'>
      <h4 className='chart-title'>{title}</h4>
      <div className='chart-wrapper'>
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}

export default Chart
