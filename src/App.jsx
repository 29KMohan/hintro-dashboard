import { useState } from "react";

import Login from "./components/Login";
import Sidebar from "./components/Sidebar";

import Dashboard from "./components/Dashboard";
import Meetings from "./components/Meetings";
import Notes from "./components/Notes";
import Flashcards from "./components/Flashcards";
import Feedback from "./components/Feedback";

import "./index.css";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [userId, setUserId] = useState(
    localStorage.getItem("userId") || ""
  );

  const [activePage, setActivePage] = useState("dashboard");

  if (!isLoggedIn) {
    return (
      <Login
        setIsLoggedIn={setIsLoggedIn}
        setUserId={setUserId}
      />
    );
  }

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        setIsLoggedIn={setIsLoggedIn}
      />

      <div className="main-content">

        {activePage === "dashboard" && (
          <Dashboard userId={userId} />
        )}

        {activePage === "meetings" && (
          <Meetings userId={userId} />
        )}

        {activePage === "notes" && (
          <Notes userId={userId} />
        )}

        {activePage === "flashcards" && (
          <Flashcards />
        )}

        {activePage === "feedback" && (
          <Feedback userId={userId} />
        )}

      </div>

    </div>
  );
}

export default App;