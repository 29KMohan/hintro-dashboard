import { useState, useEffect } from "react";
import "./Meetings.css";

function Meetings({ userId }) {

  const storageKey =
    `meetings_${userId}`;

  const getInitialMeetings = () => {

    const saved =
      localStorage.getItem(storageKey);

    if (saved) {
      return JSON.parse(saved);
    }

    if (userId === "u2") {
      return [
        {
          id:1,
          title:"Client Call",
          duration:60
        },
        {
          id:2,
          title:"Sprint Review",
          duration:45
        }
      ];
    }

    return [];
  };

  const [meetingName, setMeetingName] =
    useState("");

  const [duration, setDuration] =
    useState("");

  const [meetings, setMeetings] =
    useState(getInitialMeetings);

  useEffect(() => {

    localStorage.setItem(
      storageKey,
      JSON.stringify(meetings)
    );

  }, [meetings, storageKey]);

  const addMeeting = () => {

    if (!meetingName || !duration) {
      return;
    }

    const newMeeting = {
      id: Date.now(),
      title: meetingName,
      duration: Number(duration)
    };

    setMeetings([
      ...meetings,
      newMeeting
    ]);

    setMeetingName("");
    setDuration("");
  };

  return (
    <div className="meetings-page">

      <h1>Meetings</h1>

      <div className="meeting-form">

        <input
          value={meetingName}
          placeholder="Meeting title"
          onChange={(e)=>
            setMeetingName(
              e.target.value
            )
          }
        />

        <input
          value={duration}
          placeholder="Duration"
          onChange={(e)=>
            setDuration(
              e.target.value
            )
          }
        />

        <button onClick={addMeeting}>
          Add
        </button>

      </div>

      <div className="meetings-list">

        {meetings.map((item)=>(

          <div
            key={item.id}
            className="meeting-card"
          >
            <h2>{item.title}</h2>

            <p>
              {item.duration} mins
            </p>
          </div>

        ))}

      </div>

    </div>
  );
}

export default Meetings;