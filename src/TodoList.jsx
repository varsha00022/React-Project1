import React from "react"

const TodoList = ({todos}) => {

    return (
        <div>
            {todos.map((task, index) => (
                <div key={index}>
                    <h5>{task} &nbsp; &nbsp; <button>Delete</button></h5>
                </div>
            ))}
        </div>
    )
}

export default TodoList