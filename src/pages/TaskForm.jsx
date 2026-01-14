import {useState} from "react";
import {useTasks} from "../context/TaskContext";
import {validateTask} from "../utils/validators";
import { useNavigate } from "react-router-dom";

export default function TaskForm() {
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const {addTask} = useTasks();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationError = validateTask(title);
        if(validationError)
        {
            setError(validationError);
            return;
        }

        addTask({title});
        setTitle("");
        navigate("/");
    }

    return(
        <form onSubmit={handleSubmit}>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} 
                placeholder="Nuovo Task"/>
            {error && <p style={{color:"red"}}>{error}</p>}
            <button>Salva</button>
        </form>
    );
}