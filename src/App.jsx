// Qui andremo a impostare i percorsi di navigazione
//  Per farlo serve installare da bash il react-router-dom con il 
//  comando npm install-react-router-dom
import {BrowserRouter, Routes, Route} from "react-router-dom";
import TaskList from "./pages/TaskList";
import TaskDetail from "./pages/TaskDetail";
import TaskForm from "./pages/TaskForm";
import style from './styles/app.module.css';


export default function App() 
{
  return(
    <BrowserRouter>
      <div className={style.app}>
        <Routes>
          <Route path="/" element={<TaskList/>}/>
          <Route path="/new" element={<TaskForm/>}/>
          <Route path="/task/:id" element={<TaskDetail/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
  
}
