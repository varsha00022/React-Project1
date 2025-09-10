import React from "react"

const TodoList = ({ prop1, onDelete }) => {
  return (
    <ul className="list-group">
      {prop1.map((task, index) => (
        <li
          key={index}
          className="list-group-item d-flex justify-content-between align-items-center"
          style={{
            fontWeight: "500",
            marginBottom: "8px",
            borderRadius: "6px",
          }}
        >
          <span>{task}</span>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(index)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
