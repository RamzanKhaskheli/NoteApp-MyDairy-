import React, { useState } from "react";
import { FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import "./Note.css";

const Note = ({ id, title, content, date, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedContent, setEditedContent] = useState(content);

  const handleSave = () => {
    onEdit({ id, title: editedTitle, content: editedContent, date });
    setIsEditing(false);
  };

  return (
    <div className="note-card-container">
      <div className="note-card shadow">
        <div className="card-body position-relative">
          {!isEditing ? (
            <>
              {/* Title & Date */}
              <div className="d-flex flex-wrap justify-content-between align-items-start">
                <h5 className="card-title text-break fw-semibold text-dark">
                  {title}
                </h5>
                <small className="text-muted mt-1">{date}</small>
              </div>

              <hr className="my-2" />

              {/* Note Content */}
              <p className="card-text text-secondary mb-3">{content}</p>

              {/* Hover Buttons */}
              <div className="note-actions d-flex justify-content-center gap-3 mt-auto">
                <button
                  className="icon-btn edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  <FaEdit />
                </button>
                <button
                  className="icon-btn delete-btn"
                  onClick={() => onDelete(id)}
                >
                  <FaTrash />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Edit Mode */}
              <input
                type="text"
                className="form-control mb-2"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
              />
              <textarea
                className="form-control mb-2"
                rows="4"
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
              ></textarea>

              <div className="d-flex justify-content-end gap-2">
                <button className="btn btn-success btn-sm d-flex align-items-center gap-1" onClick={handleSave}>
                  <FaCheck /> Save
                </button>
                <button
                  className="btn btn-secondary btn-sm d-flex align-items-center gap-1"
                  onClick={() => setIsEditing(false)}
                >
                  <FaTimes /> Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Note;
