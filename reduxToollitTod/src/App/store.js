import { configureStore } from "@reduxjs/toolkit"
import todoReducer from "../features/todo/todoSlice"

export const store = configureStore({
    reducer: todoReducer
})

// save to localstorge whenever the state changes or we can say that whenever the dispatch is called

store.subscribe(() => {
    const state = store.getState();
    localStorage.setItem("todos", JSON.stringify(state.todos))
})