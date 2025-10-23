import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import Layout from './Layout';

// Register necessary Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Data for the Bar Chart
const barChartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Revenue',
      data: [1200, 1500, 1800, 1300, 2000, 1900],
      backgroundColor: 'rgba(54, 162, 235, 0.7)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1,
      borderRadius: 5,
    },
    {
      label: 'Expenses',
      data: [800, 1000, 1200, 950, 1100, 1300],
      backgroundColor: 'rgba(255, 99, 132, 0.7)',
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1,
      borderRadius: 5,
    },
  ],
};

// Data for the Pie Chart
const pieChartData = {
  labels: ['Marketing', 'Operations', 'Development', 'Sales'],
  datasets: [
    {
      label: 'Budget Allocation',
      data: [3000, 2000, 4000, 1500],
      backgroundColor: [
        'rgba(255, 99, 132, 0.7)',
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(75, 192, 192, 0.7)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
      ],
      borderWidth: 1,
    },
  ],
};

const HomePageContent = () => {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Overview</h1>
        <p className="mt-2 text-gray-500">
          Welcome to your dashboard. Here's a summary of your data.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Example info cards */}
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h3 className="text-xl font-semibold text-gray-700">Total Revenue</h3>
          <p className="mt-2 text-3xl font-bold text-green-500">$25,340</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h3 className="text-xl font-semibold text-gray-700">Total Expenses</h3>
          <p className="mt-2 text-3xl font-bold text-red-500">$12,890</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h3 className="text-xl font-semibold text-gray-700">Profit</h3>
          <p className="mt-2 text-3xl font-bold text-blue-500">$12,450</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Bar Chart */}
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            Monthly Performance
          </h2>
          <div style={{ height: '400px' }}>
            <Bar data={barChartData} />
          </div>
        </div>

        {/* Pie Chart */}
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            Budget Allocation
          </h2>
          <div className="flex h-full items-center justify-center">
            <div className="w-full max-w-md">
              <Pie data={pieChartData} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePageContent;