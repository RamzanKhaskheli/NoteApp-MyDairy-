import React, { useState, useEffect } from "react";
import Note from "./Note";
import AddBtn from "./AddBtn";

const Notes = () => {
  // Load saved notes from localStorage
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // Update localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add new note
  const addNote = (newNote) => {
    setNotes((prev) => [...prev, { ...newNote, id: Date.now() }]);
  };

  // Delete note
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  // Edit note
  const editNote = (updatedNote) => {
    const updatedNotes = notes.map((note) =>
      note.id === updatedNote.id ? updatedNote : note
    );
    setNotes(updatedNotes);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center flex-column flex-wrap flex-sm-row mt-4">
      {notes.length === 0 ? (
        <div className="text-center p-4 mt-5">
          <h2 className="text-primary fw-bold">Welcome to My Notes App 📝</h2>
          <p className="text-secondary fs-5">Your personal space — MyDiary</p>
          <p className="text-muted">Start by adding your first note below!</p>
        </div>
      ) : (
        notes.map((note) => (
          <Note
            key={note.id}
            id={note.id}
            title={note.title}
            content={note.content}
            date={note.date}
            onDelete={deleteNote}
            onEdit={editNote}
          />
        ))
      )}

      <AddBtn onAddNote={addNote} />
    </div>
  );
};

export default Notes;
