import React from 'react'
import { useState, useEffect } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import 
{ BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill, BsFillBellFill}
 from 'react-icons/bs'
 import 
 { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line,Pie, PieChart } 
 from 'recharts';
import './customcss/layout.css'
function Home() {
const [dashboardData, setDashboardData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

  const [income, setIncome] = useState(49000);
  const [expense, setExpense] = useState(29000);
  const [balance, setBalance] = useState(19000);

  const jsonString = localStorage.getItem('mc_user');

const user = jsonString ? JSON.parse(jsonString) : null;

const [username, setUsername] = useState(user?.username || 'John Paul');

   const chartData = dashboardData.map(item => ({
  name: item.monthYear,
  income: item.monthlyIncome,
  expense: item.monthlyExpense,
  remaining: item.remainingAmount
}));
      useEffect(() => {
         const fetchCurrencyData = async () => {
           try {
             // Replace with your actual Spring Boot API endpoint that returns the data
             const response = await fetch('http://localhost:8080/countriescurrency');
             if (!response.ok) {
               throw new Error(`HTTP error! status: ${response.status}`);
             }
             const data = await response.json();
              if (data.length > 0) {
             setSelectedCurrency(data[0].currencyCode);
           }
             setCurrencyData(data);
             setError(null);
           } catch (e) {
             setError("Failed to fetch data. Please check the API endpoint.");
             console.error("Fetching error: ", e);
           } finally {
             setLoading(false);
           }
         };
     
         fetchCurrencyData();
       }, []);

useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const response = await fetch('http://localhost:8080/dashboardValues', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: jsonString
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setDashboardData(data); // store backend data

      // Optionally, calculate income, expense, balance from the latest month
      if (data.length > 0) {
        const latest = data[0]; // assuming first object is the latest month
        setIncome(latest.monthlyIncome || 0);
        setExpense(latest.monthlyExpense || 0);
        setBalance(latest.remainingAmount || 0);
      }

      setError(null);
    } catch (e) {
      setError("Failed to fetch data. Please check the API endpoint.");
      console.error("Fetching error: ", e);
    } finally {
      setLoading(false);
    }
  };

  fetchDashboardData();
}, []);


  return (
    <div>
        <div className='main-title'>
            <h3>DASHBOARD</h3>
        </div>

        <div className='main-cards'>
            <div className='card'>
                <div className='card-inner'>
                    <h3>Dear</h3>
                   
                    <BsPeopleFill className='card_icon'/>
                </div>
                <h1>{username}</h1>
            </div>
            <div className='card'>
                <div className='card-inner'>
                    <h3>Monthly Income</h3>
                    <BsFillGrid3X3GapFill className='card_icon'/>
                    
                </div>
                <h1>{income}</h1>
            </div>
            <div className='card'>
                <div className='card-inner'>
                    <h3>Monthly Expenses</h3>
                     <BsFillArchiveFill className='card_icon'/>
                </div>
                <h1>{expense}</h1>
            </div>
            <div className='card'>
                <div className='card-inner'>
                    <h3>Remaining Amount</h3>
                    <BsFillBellFill className='card_icon'/>
                </div>
                <h1>{balance}</h1>
            </div>
        </div>

        <div className='charts'>
<ResponsiveContainer width="100%" height={300}>
  <BarChart
    data={chartData}
    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="income" fill="#8884d8" />
    <Bar dataKey="expense" fill="#82ca9d" />
    <Bar dataKey="remaining" fill="#ffc658" />
  </BarChart>
</ResponsiveContainer>


            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                width={500}
                height={300}
                data={chartData}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
                >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="income" />
                <YAxis />
                <Tooltip />
                <Legend />
            <Line type="monotone" dataKey="expense" stroke="#82ca9d" />
<Line type="monotone" dataKey="remaining" stroke="#ffc658" />
                </LineChart>
            </ResponsiveContainer>

        </div>
    </div>
  
  )
}
 
export default Home