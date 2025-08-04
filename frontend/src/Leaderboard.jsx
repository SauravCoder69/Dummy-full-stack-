import React, { useEffect, useState } from "react";
import axios from "axios";

function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
  
  axios.get("http://10.164.144.219:5000/api/leaderboard")

    .then(res => setLeaders(res.data))
    .catch(err => console.error("Error fetching leaderboard:", err));
}, []);


  return (
    
      
      <div className="leaderboard-container">
        <h2 style={{marginBottom:"10px"}}>Leaderboard</h2>
        <div className="leaderboard-table">
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Donations (₹)</th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((person, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{person.name}</td>
              <td>{person.donations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default Leaderboard;
