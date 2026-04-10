import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { TodoProvider } from './contexts' //due to index.js
import { TodoForm, TodoItem } from './components'
import { div } from 'framer-motion/client'

function App() {
  //todos are come from  context and u need to store theme somewhere and after storing the ui changes so u need a states t
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    // Now make a todo as it is not a string it is the obeject
    const newTodo = {
      id: Date.now(),
      ...todo
    }
    // in todos list there will be already exist todos.
    setTodos((prevList) => [newTodo, ...prevList]) // add todo into todos as by mantaining old once 
  }


  // updateTodo function updates a specific todo in the list
  // ------------------------------------------------------
  // 1. setTodos receives the previous todo list (prevList) 
  //    and returns a new array using map().
  // 2. map() loops over each todo (prevTodo) in prevList:
  //      - If prevTodo.id matches the id we want to update, 
  //        replace it with the new todo object.
  //      - Otherwise, keep prevTodo as is.
  // 3. This creates a completely new array with only the 
  //    target todo updated, leaving all other todos unchanged.
  // 4. React then replaces the old todo list with this new array.
  // 5. Using map() ensures immutability — the original array 
  //    is not mutated, which is important in React for state updates.

  // the core logic of map 
  //how map() works (step by step)
  // You start with an original array.
  // Example:
  // const arr = [1, 2, 3];
  // const newArr = arr.map(item => item * 2); // [1*2,2*2,3*2]

  //behind the map (internal working)

  // function doubleArray(arr) {
  //   let newArr = [];
  //   for (let i = 0; i < arr.length; i++) {
  //     newArr[i] = arr[i] * 2; // Apply operation
  //   }
  //   return newArr; // return the new array
  //  }

  // const original = [1, 2, 3];
  // const result = doubleArray(original);

  // console.log(result); // [2, 4, 6]
  // console.log(original); // [1, 2, 3] → original stays intact

  const updateTodo = (id, todo) => {
    // it get the only one todo which we want to change not the whole list todos .in terms of parameters
    // ex we talk in TodoItem is :- id=2 ,todo={id:2,todo:"update b",complete:}

    // todos.map((prevTodo)=> (prevTodo.id === id ? todo:prevTodo))
    setTodos((prevList) => prevList.map((prevTodo) => prevTodo.id === id ? todo : prevTodo))
  }

  const deleteTodo = (id) => {
    setTodos((prevList) => prevList.filter((todo) => (todo.id !== id)))
  }

  const toggleComplete = (id) => {
    setTodos((prevList) => prevList.map((prevTodo) => (prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo)))
  }

  useEffect(() => {
    //in localStorage all store in the string format.So we need to serialize and deserialize it into json format
    // localStorage.getItem("todos")
    const todos = JSON.parse(localStorage.getItem("todos"))
    // before set we need to get

    // if it does not give null so then check if its length is > 0 means their is todos
    if (todos && todos.length > 0) {
      setTodos(todos)
    }
  }, [])

  // when the change in todos arrays means we wants to set in localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div >
    </TodoProvider>
  )
}

export default App
