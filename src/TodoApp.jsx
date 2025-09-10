import React, { useState } from "react"
import TodoList from "./TodoList"

const TodoApp = () => {
  const [task, setTask] = useState("")
  const [todos, setTodos] = useState([])

  function func1(e) {
    setTask(e.target.value)
  }

  function submitHandler(e) {
    e.preventDefault()
    if (task.trim() === "") return
    setTodos([...todos, task])
    setTask("")
  }

  function deleteTask(index) {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <div className="d-flex justify-content-center align-items-center mt-5">
      <div
        className="card shadow-lg p-4 border-0"
        style={{ width: "28rem", borderRadius: "15px" }}
      >
        <div className="card-body">
          <h3
            className="card-title text-center mb-4"
            style={{ color: "blue" }} // heading in blue
          >
            Todo List
          </h3>

          <form onSubmit={submitHandler} className="d-flex flex-column mb-4">
            <input
              type="text"
              className="form-control mb-2"
              value={task}
              onChange={func1}
            />
            <button
              type="submit"
              className="btn"
              style={{
                width: "80px",
                height: "40px",
                alignSelf: "center",
                backgroundColor: "green", // green button
                color: "white",
                borderRadius: "0px", // square button
              }}
            >
              Add
            </button>
          </form>

          <TodoList prop1={todos} onDelete={deleteTask} />
        </div>
      </div>
    </div>
  )
}

export default TodoApp

