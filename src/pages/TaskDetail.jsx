import {useParams, useNavigate} from "react-router-dom";
import {useTasks} from "../context/TaskContext";
import { useState } from "react";

export default function TaskDetail() {
    const {id} = useParams(); // Lo prende dall'URL
    const {tasks, updateTask, deleteTask} = useTasks();
    const navigate = useNavigate();

    const task = tasks.find(t => t.id === Number(id));

    if(!task)
        return <p>Task non trovato</p>;

    const toggleCompleted = () => {
        console.log("Premuto");
        console.log("Pre: " + task.completed);
        updateTask({...task, completed: !task.completed});
        console.log("Post: " + !task.completed);
    };

    const handleDelete = () => {
        deleteTask(task.id);
        navigate("/");
    }

    return(
        <div>
            <h2>Dettaglio Task</h2>
            <button onClick={() => navigate("/")}>Torna alla lista</button>
            <p>
                <strong>Titolo:</strong> {task.title}
            </p>
            <p>
                <strong>Stato:</strong> {task.completed ? "Completato" : "Da Fare"}
            </p>

            <button onClick={toggleCompleted}>
                {task.completed ? "Segna come da fare" : "Segna come Completato"}
            </button>
            <button onClick={handleDelete}>
                Elimina
            </button>
        </div>
    );
}