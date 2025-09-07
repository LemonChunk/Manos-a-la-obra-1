import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import trashIcon from "./assets/63481.png";
function App() {
  return (
    <div className='app'>
      <h1>Lista de tareas de Joaquín</h1>

      <form>
        <input type="text" placeholder='Nueva Tarea...' required id='newTask'></input>
        <button id='add'>ADD</button>
      </form>
      <ul>
        <li>
          <label>
            <input type="checkbox"></input>
            <p className="task__text">Task N</p>
          </label>
          <button className='basura'><img src={trashIcon} alt="Eliminar" style={{ width: '20px', height: '20px' }} /></button>
        </li>
        <li>
          <label>
            <input type="checkbox"></input>
            <p className="task__text">Task N-1</p>
          </label>
          <button className='basura'><img src={trashIcon} alt="Eliminar" style={{ width: '20px', height: '20px' }} /></button>
        </li>
        <li>
          <label>
            <input type="checkbox"></input>
            <p className="task__text">Task N-2</p>
          </label>
          <button className='basura'><img src={trashIcon} alt="Eliminar" style={{ width: '20px', height: '20px' }} /></button>
        </li>
        <li>
          <label>
            <input type="checkbox"></input>
            <p className="task__text">Task N-3</p>
          </label>
          <button className='basura'><img src={trashIcon} alt="Eliminar" style={{ width: '20px', height: '20px' }} /></button>
        </li>
        <li>
          <label>
            <input type="checkbox"></input>
            <p className="task__text">Task N-4</p>
          </label>
          <button className='basura'><img src={trashIcon} alt="Eliminar" style={{ width: '20px', height: '20px' }} /></button>
        </li>
      </ul>
    </div> 
  )
}

export default App
