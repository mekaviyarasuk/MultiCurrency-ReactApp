import React, { useEffect, useState } from 'react';

function Temp() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/temp')
      .then(response => response.text())
      .then(data => setMessage(data))
      .catch(error => setMessage('Error fetching data'));
  }, []);

  return (
    <div>
      <h2>Temp Component</h2>
      <p>{message}</p>
    </div>
  );
}

export default Temp;

