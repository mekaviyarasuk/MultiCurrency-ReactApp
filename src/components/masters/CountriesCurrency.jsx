import React from 'react'
import { useState, useEffect } from 'react';
import './masters.css'
function CountriesCurrency() {
    const [currencyData, setCurrencyData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCurrencyData = async () => {
            try {
                // Replace with your actual Spring Boot API endpoint that returns the data
                const response = await fetch('http://localhost:8080/countriescurrency');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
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

    if (loading) {
        return <div className="p-4 text-center text-gray-500">Loading...</div>;
    }

    if (error) {
        return <div className="p-4 text-center text-red-500">{error}</div>;
    }


    return (

                <div className='hide-scrollbar' style={{
                    width: '100%',
                    overflowY: 'auto',
                    borderRadius: '8px',
                    scrollbarColor: 'auto'
                }}>
                    <h1 className="tableTitle">Currency Codes and Countries</h1>
                    <div>
                        <table className="tableStyle">
                            <thead className="table-header">
                                <tr>
                                    <th >
                                        Country
                                    </th>
                                    <th>

                                        Currency Code
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="table-data">
                                {currencyData.map((currency, index) => (
                                    <tr key={index}>
                                        <td >{currency.country}</td>
                                        <td >{currency.currencyCode}</td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
    )
}

export default CountriesCurrency