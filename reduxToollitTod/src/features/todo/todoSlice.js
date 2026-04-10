import { createSlice, nanoid } from "@reduxjs/toolkit"

// default data
const defaultTodos = [
    { id: 1, text: "Todo msg" }
]

const loadTodo = () => {
    try {
        const data = localStorage.getItem("todos")
        return data ? JSON.parse(data) : defaultTodos
    } catch (error) {
        return defaultTodos
    }
}

const initialState = {
    // todos: [
    //     { id: 1, text: "Todo msg" }
    // ]
    todos: loadTodo()
    //also add another properties like authToken, etc.
}

export const todoSilce = createSlice({
    name: "todo",
    initialState,
    reducers: {
        // add the functions like addTodo,updateTodo etc 
        addTodo: (state, action) => {
            const newTodo = {
                id: nanoid(),
                // text:"hello,"
                text: action.payload
            }
            state.todos.push(newTodo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }
    }
})

export const { addTodo, removeTodo } = todoSilce.actions

const todoReducer = todoSilce.reducer

export default todoReducer;