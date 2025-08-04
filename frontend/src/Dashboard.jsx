import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [data, setData] = useState(null);
useEffect(() => {
  // axios.get("http://localhost:5000/api/intern-data")
 axios.get("http://10.164.144.219:5000/api/intern-data")


    .then(res => setData(res.data))
    .catch(err => console.error("Error fetching intern data:", err));
}, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      
      <h2>Welcome, {data.name}</h2>
      <p><strong>Referral Code:</strong> {data.referralCode}</p>
      <p><strong>Total Donations:</strong> ₹{data.donations}</p>
     <div className="rewards-section">
      <h4>Rewards:</h4>
      <ul>
        {data.rewards.map((reward, index) => <li key={index}>{reward}</li>)}
      </ul>
    </div>
    </div>
  );
}

export default Dashboard;
