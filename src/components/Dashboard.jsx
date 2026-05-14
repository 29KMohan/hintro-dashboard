import "./Dashboard.css";

function Dashboard({ userId }) {

  const meetings =
    JSON.parse(
      localStorage.getItem(
        `meetings_${userId}`
      )
    ) || [];

  const notes =
    JSON.parse(
      localStorage.getItem(
        `notes_${userId}`
      )
    ) || [];

  const stats = {

    sessions: meetings.length,

    minutes: meetings.reduce(
      (total, item) =>
        total + item.duration,
      0
    ),

    chats: notes.length,

  };

  return (
    <div className="dashboard-page">

      <div className="welcome-box">
        <h1>
          Hi, Kushagra 👋
        </h1>

        <p>
          Welcome to Hintro
        </p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>{stats.sessions}</h2>
          <p>Sessions</p>
        </div>

        <div className="stat-card">
          <h2>{stats.minutes}</h2>
          <p>Minutes</p>
        </div>

        <div className="stat-card">
          <h2>{stats.chats}</h2>
          <p>AI Chats</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;