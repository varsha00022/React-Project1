import React, { useState } from "react"
import TodoList from './TodoList';
import "./Todo.css" 
const TodoApp = () => {
    const[task,setTask]=useState('');
    const[todos,setTodos]=useState([]);
    function func1(e){
       
        setTask(e.target.value);
    }
    function submitHandler(e){
        e.preventDefault();
        console.log(task);
        const List=[...todos,task];
        setTodos(List);
        setTask("")
        console.log(todos)
    }

    return (
        <div>
            <div className="card" style={{width: "18rem"}}>

                <div className="card-body">
                    <h5 className="card-title">Todo List Items</h5>
                    <form onSubmit={submitHandler}>
                        <input type="text" name="task" value={task} onChange={func1}/>
                        <input type="submit" value="Add" name="Add"/>
                
                    </form>
                    <TodoList todos={todos}/>
                </div>
            </div>

        </div>
    )
}
export default TodoApp