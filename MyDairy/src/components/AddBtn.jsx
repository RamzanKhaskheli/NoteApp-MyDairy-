import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import "./Addbtn.css";

const AddBtn = ({ onAddNote }) => {
  const [showForm, setShowForm] = useState(false);
  const [noteData, setNoteData] = useState({ title: "", content: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNoteData({ ...noteData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!noteData.title.trim() || !noteData.content.trim()) return;

    const today = new Date();
    const date = today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    onAddNote({ ...noteData, date });
    setNoteData({ title: "", content: "" });
    setShowForm(false);
  };

  return (
    <>
      <div className="floating-btn add-btn" onClick={() => setShowForm(true)}>
        <FaPlus className="add-icon"/>
      </div>

      {showForm && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <h5 className="mb-3">Add New Note</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={noteData.title}
                  onChange={handleChange}
                  placeholder="Enter note title"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Content</label>
                <textarea
                  name="content"
                  className="form-control"
                  rows="3"
                  value={noteData.content}
                  onChange={handleChange}
                  placeholder="Write your note..."
                ></textarea>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AddBtn;
