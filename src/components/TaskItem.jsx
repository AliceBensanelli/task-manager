// Questo è component, cioè il mattoncino minimo in React
import {Link} from "react-router-dom";
import {useTasks} from "../context/TaskContext";
import style from "../styles/task.module.css";

export default function TaskItem({task}) {
    const {deleteTask} = useTasks();

    return(
        <div className={style.task}>
            <span>{task.title}</span>
            <span>{task.completed}</span>
            <Link to={`/task/${task.id}`}>Dettagli</Link>
            <button onClick={() => deleteTask(task.id)}>X</button>
        </div>
    );
}