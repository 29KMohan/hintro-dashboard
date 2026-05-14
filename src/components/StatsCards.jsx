import { useEffect, useState } from "react";
import api from "../services/api";
import "./StatsCards.css";

function StatsCards() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get("/api/call-sessions/stats");
      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!stats) {
    return <p>Loading...</p>;
  }

  return (
    <div className="stats-container">
      <div className="stat-card">
        <p className="stat-title">Sessions</p>
        <h3>{stats.totalSessions}</h3>
      </div>

      <div className="stat-card">
        <p className="stat-title">Duration</p>
        <h3>{stats.averageDuration}</h3>
      </div>

      <div className="stat-card">
        <p className="stat-title">AI Chats</p>
        <h3>{stats.totalAIInteractions}</h3>
      </div>
    </div>
  );
}

export default StatsCards;