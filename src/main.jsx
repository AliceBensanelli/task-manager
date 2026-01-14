import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Qui importo i context e i provider globali
// Qui creo un oggetto chiamato TaskProvider che si basa sul file TaskContext
import {TaskProvider} from "./context/TaskContext"; // stato dell'applicativo
// Qui creo un oggetto chiamato UIProvider che si basa sul file UIContext
import {UIProvider} from "./context/UIContext"; // tema da usare, prefenze UI


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UIProvider> 
      <TaskProvider>
        <App/>
      </TaskProvider>
    </UIProvider>
  </React.StrictMode>,
)
