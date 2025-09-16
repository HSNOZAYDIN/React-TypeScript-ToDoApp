import { useState } from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'

function App() {


  return (

    <div>
      <div style={{ width: "400px" }}>
        <TodoCreate />
        <div style={{ marginTop: 20, width: "100%" }}>
          <TodoList />
        </div>
      </div>

    </div>

  )
}

export default App
