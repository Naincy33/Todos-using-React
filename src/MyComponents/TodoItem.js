import React from 'react';

function TodoItem({ todo, onDelete }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h5 className="card-title text-primary">{todo.title}</h5>
        <p className="card-text">{todo.desc}</p>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => onDelete(todo)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;

