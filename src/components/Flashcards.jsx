import "./Flashcards.css";

function Flashcards() {

  const flashcards = [

    {
      title: "React Hooks",
      desc: "useState, useEffect, useRef"
    },

    {
      title: "JavaScript Arrays",
      desc: "map, filter, reduce"
    },

    {
      title: "CSS Flexbox",
      desc: "justify-content, align-items"
    }

  ];


  return (
    <div className="flashcards-page">

      <h1>
        Flashcards
      </h1>


      <div className="flashcards-grid">

        {flashcards.map((card, index) => (

          <div
            key={index}
            className="flash-card"
          >

            <h2>
              {card.title}
            </h2>

            <p>
              {card.desc}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Flashcards;