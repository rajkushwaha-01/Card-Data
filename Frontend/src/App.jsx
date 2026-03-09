import React, { useState } from "react";

const App = () => {

  const [notes, setNotes] = useState([]);

  async function getData() {
    const res = await fetch("http://localhost:3000/api/getnotes");
    const result = await res.json();

    console.log(result);

    setNotes(result.notes);
  }

  return (
    <>
      <button onClick={getData}>GET DATA</button>

      {notes.map((note) => (
        <div className="card" key={note._id}>
          <h3>{note.title}</h3>
          <p>{note.description}</p>
        </div>
      ))}
    </>
  );
};

export default App;