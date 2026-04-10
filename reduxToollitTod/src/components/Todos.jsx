import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'
import { MdDelete } from "react-icons/md";
function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    const deleteTodo = (id) => {
        dispatch(removeTodo(id))
        console.log("Todo is deleted :- ", id);

    }

    return (
        <>
            <div>Todos</div>
            <ul className="list-none">
                {todos.map((todo) => (
                    <li
                        className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
                        key={todo.id}
                    >
                        <div className='text-white'>{todo.text}</div>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
                        >
                            <MdDelete />
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default Todos