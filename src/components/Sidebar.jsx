import "./Sidebar.css";

function Sidebar({ activePage, setActivePage, setIsLoggedIn }) {
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");

    setIsLoggedIn(false);
  };

  return (
    <div className="sidebar">
      <h2 className="logo">Hintro</h2>

      <div
        className={activePage === "dashboard" ? "menu active" : "menu"}
        onClick={() => setActivePage("dashboard")}
      >
        📊 Dashboard
      </div>

      <div
        className={activePage === "meetings" ? "menu active" : "menu"}
        onClick={() => setActivePage("meetings")}
      >
        📞 Meetings
      </div>

      <div
        className={activePage === "notes" ? "menu active" : "menu"}
        onClick={() => setActivePage("notes")}
      >
        📝 Notes
      </div>

      <div
        className={activePage === "flashcards" ? "menu active" : "menu"}
        onClick={() => setActivePage("flashcards")}
      >
        🧠 Flashcards
      </div>

      <div
        className={activePage === "feedback" ? "menu active" : "menu"}
        onClick={() => setActivePage("feedback")}
      >
        💬 Feedback
      </div>

      <div className="menu logout-btn" onClick={handleLogout}>
        🚪 Logout
      </div>
    </div>
  );
}

export default Sidebar;
