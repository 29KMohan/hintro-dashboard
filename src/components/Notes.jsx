import { useState, useEffect } from "react";
import "./Notes.css";

function Notes({ userId }) {

  const storageKey =
    `notes_${userId}`;

  const getInitialNotes = () => {

    const saved =
      localStorage.getItem(storageKey);

    if (saved) {
      return JSON.parse(saved);
    }

    if (userId === "u2") {
      return [
        "Project demo tomorrow",
        "Code Testing Process"
      ];
    }

    return [];
  };

  const [noteText, setNoteText] =
    useState("");

  const [notes, setNotes] =
    useState(getInitialNotes);

  useEffect(() => {

    localStorage.setItem(
      storageKey,
      JSON.stringify(notes)
    );

  }, [notes, storageKey]);

  const addNote = () => {

    if (!noteText) return;

    setNotes([
      ...notes,
      noteText
    ]);

    setNoteText("");
  };

  return (
    <div className="notes-page">

      <h1>Notes</h1>

      <div className="note-form">

        <input
          value={noteText}
          placeholder="Write note..."
          onChange={(e)=>
            setNoteText(
              e.target.value
            )
          }
        />

        <button onClick={addNote}>
          Add Note
        </button>

      </div>

      <div className="notes-list">

        {notes.map((note,index)=>(

          <div
            key={index}
            className="note-card"
          >
            {note}
          </div>

        ))}

      </div>

    </div>
  );
}

export default Notes;