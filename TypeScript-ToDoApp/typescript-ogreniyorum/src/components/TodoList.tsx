import React from 'react'
import Todo from './Todo'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import type { TodoType } from '../types/Types'

function TodoList() {

    const { todos } = useSelector((state: RootState) => state.todo)
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {todos && todos.map((todo: TodoType) => {
                return <Todo key={todo.id} todoProps={todo} />
            })}
        </div>
    )
}


export default TodoList