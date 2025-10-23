import React from 'react'
import { useState, useEffect } from 'react';
import './GetIncome.css'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function GetIncome() {
  const [isEditable, setIsEditable] = useState(false);
  const [currencyData, setCurrencyData] = useState([]);
  const [selectedCurrency, setSelectedCurrency] = useState(""); // store user choice
 const [income, setIncome] = useState("");
 //---------------------------
  const jsonString = localStorage.getItem('mc_user');

  const user = JSON.parse(jsonString);
   //alert(user.getItem('username'));
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     var response = await fetch('http://localhost:8080/insertincome', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: user.username,
                    currencyCode: selectedCurrency,
                    incomeAmount: income
                })
            });
           // alert('Respnse status: ' + response.status);
           // alert('Respnse ok: ' + response.ok);
            if (response.ok) {
               // alert("Income data submitted successfully");
                toast.success("Income submitted successfully!");
                // Optionally, you can clear the form or provide further feedback to the user here
            }

    } catch (error) {
      console.error('Error submitting form:', error);
    }
  }

  // Handle dropdown change
  const handleChange = (event) => { 
    setSelectedCurrency(event.target.value); // store selected value

  };
  //--------------------------------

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


  
  return (
    <div className="income-content-area">
      <form className="income-form" onSubmit={handleSubmit}>
        <h2>Income Details</h2>
        <div>
          <label>Name:</label>
          <input type="text" value={user.username} placeholder="Enter something"  readOnly={!isEditable}/>
        </div>
        <div>
          <label>Currency Type:</label>

          <select id="currency" className="currency-dropdown" value={selectedCurrency}
            onChange={handleChange}>
            {currencyData.map((item, index) => (
              <option key={index} value={item.currencyCode}>
                {item.currencyCode} - {item.country}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Income:</label>
          <input type="number" readOnly={isEditable} placeholder="Enter the income" onChange={(e) => setIncome(e.target.value)} required/>
        </div>
        <div>
          <button className="incomeButton" type="submit">Submit</button>
        </div>

      </form>
<ToastContainer position="top-center" autoClose={3000} />
    </div>
  )
}

export default GetIncome