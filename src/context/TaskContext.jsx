// Qui andremo a gestire la lista dei singoli task, il CRUD e gli eventuali filtri.
//  Insomma, tutto quello che riguarda la gestione di tanti singoli component

import { createContext, useContext, useState } from "react";

const TaskContext = createContext();

export const TaskProvider = ({children}) => {
    //CRUD 
    //Lettura
    const [tasks, setTasks] = useState([{id:1,title:"Prova",completed:false}]);

    //Inserimento
    const addTask = (task) => {
        setTasks((prevTasks) => [
        ...prevTasks,
        { ...task, id: Date.now(), completed: false }
        ]);
    };

    const updateTask = (updatedTask) => {
        setTasks((prevTasks) =>
        prevTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t))
        );
    };

    const deleteTask = (id) => {
        setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
        {children}
        </TaskContext.Provider>
    );
    
};

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error("useTasks deve essere usato dentro TaskProvider");
    }
    return context;
};
