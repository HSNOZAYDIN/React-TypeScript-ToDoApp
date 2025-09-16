import React, { useState } from 'react'
import '../css/TodoCreate.css'
import { useDispatch } from 'react-redux'
import { createTodo } from '../redux/todoSlice';
import type { TodoType } from '../types/Types';
function TodoCreate() {

    const dispatch = useDispatch();

    const [newTodo, setNewTodo] = useState<string>('');

    const handleCreateTodo = () => {
        if (newTodo.trim() === '') {
            alert('Please enter a todo item');
            return;
        }

        const payload: TodoType = {
            id: Math.floor(Math.random() * 1000),
            content: newTodo,
        }

        dispatch(createTodo(payload));
        setNewTodo('');
    }
    return (
        <div className='todo-create'>
            <input
                value={newTodo}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)}
                className='todo-input' type="text" placeholder="Todo Create" />
            <button onClick={handleCreateTodo} className='todo-button'>Add</button>
        </div>
    )
}
export default TodoCreate