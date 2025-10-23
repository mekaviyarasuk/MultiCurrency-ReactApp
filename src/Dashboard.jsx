import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const data = {
  labels: ['USD', 'EUR', 'INR', 'GBP'],
  datasets: [
    {
      label: 'Budget',
      data: [1200, 900, 15000, 700],
      backgroundColor: 'rgba(54, 162, 235, 0.5)',
    },
    {
      label: 'Expense',
      data: [800, 600, 12000, 500],
      backgroundColor: 'rgba(255, 99, 132, 0.5)',
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    title: { display: true, text: 'Multi-Currency Budget Dashboard' },
  },
};

function Dashboard() {
  return (
    <div className="container d-flex justify-content-right align-items-center" style={{ minHeight: '80vh' }}>
      <div style={{ width: '960px', background: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 0 10px #ccc' }}>
        <h2 className="mb-4 text-center">Dashboard</h2>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default Dashboard;