import React, { useState } from 'react';

function HomePage() {
  const [message, setMessage] = useState('');
  const fetchDataFromApi = async () => {
    const response = await fetch('/api/greeting');
    const data = await response.json();
    setMessage(data.message);
  };

  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={fetchDataFromApi}>Get Greeting from API</button>
      {message && <p style={{ color: 'lightblue' }}>{message}</p>}
    </div>
  );
}

export default HomePage;
