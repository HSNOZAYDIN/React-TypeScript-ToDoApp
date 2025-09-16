import React, { useState } from 'react'
import { IoIosRemoveCircleOutline } from "react-icons/io";
import { FaCheck } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { LuClipboardCheck } from "react-icons/lu";
import '../App.css';
import '../css/TodoCreate.css';
import type { TodoType } from '../types/Types';
import { useDispatch } from 'react-redux';
import { removeTodoById, updateTodo } from '../redux/todoSlice';

interface TodoProps {
    todoProps: TodoType
}

function Todo({ todoProps }: TodoProps) {
    const { id, content } = todoProps;

    const [editable, setEditable] = useState<boolean>(false);
    const [newTodo, setNewTodo] = useState<string>(content ?? "");

    const dispatch = useDispatch();

    const handleRemoveTodo = () => {
        dispatch(removeTodoById(id));
    }

    const handleCompleteTodo = () => {
        dispatch(removeTodoById(id));
        alert('Todo is completed :)');
    }

    const handleUpdateTodo = () => {
        const payload: TodoType = {
            id: id,
            content: newTodo,
        }
        dispatch(updateTodo(payload));
        setEditable(false);
    }

    return (
        <div className='todoList'>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%"
                }}
            >
                <div style={{ flex: 1, marginRight: "12px" }}>
                    {editable ? (
                        <input
                            type="text"
                            value={newTodo}
                            onChange={(e) => setNewTodo(e.target.value)}
                            style={{
                                width: "100%",
                                border: "none",
                                borderBottom: "1px solid lightgrey",
                                outline: "none",
                                resize: "none",
                                overflowWrap: "break-word"
                            }}
                        />
                    ) : (
                        <div>{content}</div>
                    )}
                </div>

                <div style={{ display: "flex", gap: "8px" }}>
                    <IoIosRemoveCircleOutline onClick={handleRemoveTodo} className='icons' />

                    {editable ? (
                        <LuClipboardCheck className='icons' onClick={handleUpdateTodo} />
                    ) : (
                        <FaRegEdit onClick={() => setEditable(true)} className='icons' />
                    )}

                    <FaCheck onClick={handleCompleteTodo} className='icons' />
                </div>
            </div>
        </div>
    )
}

export default Todo
