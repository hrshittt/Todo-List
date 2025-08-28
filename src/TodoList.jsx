import { useState } from 'react';
import {v4 as uuidv4} from 'uuid';
import './TodoList.css';

export default function TodoList() {
    let [todos , setTodos] = useState([{task:"Sample-task" , id:uuidv4() , isDone: false}]);
    let[newTodo, setNewTodo] = useState("");

    let addNewTask =()=>{
        console.log("Adding new task:");
        setTodos((prevTodos)=>{
            return [...prevTodos, {task: newTodo, id: uuidv4() , isDone: false}];
        });
        setNewTodo(""); // Clear the input field after adding the task
    }

    let updateTodoValue = (event) =>{
        console.log("Updating todo value:", event.target.value);
        setNewTodo(event.target.value);
    }

    let deleteTodo =(id) =>{
        console.log("Deleting todo");
        setTodos(todos.filter((todo)=> todo.id !== id));
    }

    let markAsDone = (id) => {
        setTodos((prevTodos) =>{
            prevTodos.map((todo) => {
                if(todo.id === id) {
                    return {...todo, isDone: true};
                }
                return todo;
            })
        });
    }
    
    return (
        <div className="todo-container">
            <input type="text" placeholder="Add a new task" value={newTodo} onChange={updateTodoValue} />
            <button onClick={addNewTask}> Add</button>
            
            <p>Tasks Todo</p>
            <ul>
                {
                    todos.map((todo)=>(
                         <li key={todo.id}>
                         <span className={todo.isDone ? "done" : ""}>{todo.task}
                            &nbsp; &nbsp;
                            <button className="delete" onClick={() => deleteTodo(todo.id)}>delete</button>
                            <button onClick={() => markAsDone(todo.id)}>Mark As Done</button>
                         </span>
                         </li>
                    ))
                }

            </ul>
        </div>
    )
}