import React from 'react'
import Dashboard from "./Dashboard";
import Leaderboard from "./Leaderboard";
import './index.css';



function App() {
  return (
    <div  style={{textAlign:"center",padding: "20px", fontFamily: "Arial" }}>
      <h1>Intern Dashboard</h1>
      <Dashboard/>
      <hr />
      <Leaderboard/>
    </div>
  );
}

export default App;