import { useState, useEffect } from "react";
import "./Feedback.css";

function Feedback({ userId }) {

  const storageKey =
    `feedback_${userId}`;

  const getDefaultFeedback = () => {

    if (userId === "u2") {
      return [
        "Dashboard UI looks premium."
      ];
    }

    return [];
  };

  const [input, setInput] =
    useState("");

  const [editIndex, setEditIndex] =
    useState(null);

  const [feedbacks, setFeedbacks] =
    useState(() => {

      const saved =
        localStorage.getItem(
          storageKey
        );

      return saved
        ? JSON.parse(saved)
        : getDefaultFeedback();

    });

  useEffect(() => {

    localStorage.setItem(
      storageKey,
      JSON.stringify(
        feedbacks
      )
    );

  }, [feedbacks, storageKey]);

  const handleSubmit = () => {

    if (!input.trim()) return;

    if (editIndex !== null) {

      const updated =
        [...feedbacks];

      updated[
        editIndex
      ] = input;

      setFeedbacks(
        updated
      );

      setEditIndex(
        null
      );

    } else {

      setFeedbacks([
        ...feedbacks,
        input
      ]);

    }

    setInput("");

  };

  const editFeedback =
    (index) => {

      setInput(
        feedbacks[index]
      );

      setEditIndex(
        index
      );

    };

  return (
    <div className="feedback-page">

      <h1>
        Feedback
      </h1>

      <textarea
        value={input}
        placeholder="Write your thoughts..."
        onChange={(e)=>
          setInput(
            e.target.value
          )
        }
      />

      <button
        onClick={handleSubmit}
      >
        {editIndex !== null
          ? "Update Feedback"
          : "Submit Feedback"}
      </button>

      <div className="feedback-list">

        {feedbacks.map(
          (item, index) => (

          <div
            key={index}
            className="feedback-result"
          >

            <p>
              {item}
            </p>

            <button
              onClick={() =>
                editFeedback(
                  index
                )
              }
            >
              Edit
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Feedback;