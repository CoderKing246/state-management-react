import { createContext, useContext } from "react";

// defaults values :-In React, the defaultValue in createContext serves as a "last resort" fallback for components that consume the context. React
// We define it for the following primary reasons:
// Fallback for Missing Providers: If a component calls useContext(MyContext) but is not wrapped inside a corresponding <MyContext.Provider>, it will receive this default value instead of undefined.
//each todo is a object so we store the arrays of all todo objects and name it as todos
export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            todo: "Todo msg or title",
            completed: false
        }
    ],
    //now defines its functionality like we do in themeSwitcher app
    addTodo: (todo) => { },
    updateTodo: (id, todo) => { },
    deleteTodo: (id) => { },
    // todo is completed or not 
    toggleComplete: (id) => { }


});

export const useTodo = () => {
    return useContext(TodoContext);
}

// Provider
export const TodoProvider = TodoContext.Provider