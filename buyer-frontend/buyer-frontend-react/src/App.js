import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// const API_URL = 'http://localhost:8000/api/buyers/';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4225/api/buyers/';

function App() {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch buyers from backend
  const fetchBuyers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_URL);
      setBuyers(response.data);
    } catch (err) {
      setError('Failed to load buyers. Make sure backend is running on port 8000.');
      console.error('Error fetching buyers:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load buyers on component mount
  useEffect(() => {
    fetchBuyers();
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>🏢 Buyer Information System</h1>
        <button onClick={fetchBuyers} className="refresh-btn">
          Refresh Data
        </button>
      </header>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Buyers</h3>
          <p className="stat-number">{buyers.length}</p>
        </div>
      </div>

      <div className="content">
        {loading && <p className="loading">Loading buyers...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && buyers.length === 0 && (
          <p className="no-data">No buyers found</p>
        )}

        {!loading && !error && buyers.length > 0 && (
          <table className="buyers-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {buyers.map(buyer => (
                <tr key={buyer.id}>
                  <td>{buyer.id}</td>
                  <td><strong>{buyer.name}</strong></td>
                  <td>{buyer.email}</td>
                  <td>{buyer.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
