import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const SkillsChart = ({ score }) => {
  const data = {
    labels: ['Score', 'Remaining'],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: [
          'rgba(147, 51, 234, 0.8)',
          'rgba(229, 231, 235, 0.3)',
        ],
        borderColor: [
          'rgba(147, 51, 234, 1)',
          'rgba(229, 231, 235, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.label + ': ' + context.parsed + '%'
          }
        }
      }
    },
  }

  return (
    <div className="flex justify-center items-center my-6">
      <div className="w-64 h-64">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  )
}

export default SkillsChart
