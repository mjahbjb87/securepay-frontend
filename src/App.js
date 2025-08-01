import React, { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/health')
      .then((res) => res.json())
      .then((data) => {
        setStatus(data);
      })
      .catch((error) => {
        console.error("API call failed:", error);
        setStatus({ status: "FAIL", db: "Disconnected" });
      });
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>SecurePay Status</h1>
      {status ? (
        <>
          <p>Backend: {status.status}</p>
          <p>DB: {status.db}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;
