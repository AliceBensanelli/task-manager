import {useState} from "react"
// Mi serve per avere tutta la collezione dei dati e le azioni del CRUD
import {useTasks} from "../context/TaskContext";
// Mi servono per i modelli dei singoli item
import TaskItem from "../components/TaskItem";
import TaskFilter from "../components/TaskFilter";
import {Link} from "react-router-dom"

export default function TaskList() {
    const {tasks} = useTasks();
    const [filter, setFilter] = useState("all");

    const filteredTasks = tasks.filter((task) => {
        if(filter === "completed")
            return task.completed;
        if(filter === "todo")
            return !task.completed;
        return true;
    })
    
    return(
        <>
            <h1>Task List</h1>
            
            <Link to="/new">Aggiungi Task</Link>
            <br/>
            <TaskFilter filter={filter} setFilter={setFilter}/>
            
            {filteredTasks.length === 0 && <p>Nessun Task disponibile</p>}
            
            <ul>
                {filteredTasks.map((task) => (
                    <li key={task.id}>
                        <Link to={`/task/${task.id}`}>
                            {task.title}   {task.completed ? "Completato" : "Da Fare"}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
