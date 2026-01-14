import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export const UIProvider = ({children}) => {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

    return(
        <UIContext.Provider value= {{theme, toggleTheme}}>
            {children}
        </UIContext.Provider>
    );
}

export const useUI = () => useContext(UIContext);