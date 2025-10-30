import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [tareas, setTareas] = useState([]);
    const [nuevaTarea, setNuevaTarea] = useState('');

useEffect(() => {
        const fetchTareas = async () => {
            const response = await axios.get('http://localhost:5000/tareas');
            setTareas(response.data);
        };
        fetchTareas();
    }, []);

    const agregarTarea = async () => {
        const response = await axios.post('http://localhost:5000/tareas', { tarea: nuevaTarea });
        setTareas([...tareas, response.data]);
        setNuevaTarea('');
    };

    return (
        <div>
            <h1>Lista de Tareas</h1>
            <input 
                type="text" 
                value={nuevaTarea} 
                onChange={(e) => setNuevaTarea(e.target.value)} 
            />
            <button onClick={agregarTarea}>Agregar Tarea</button>
            <ul>
                {tareas.map((tarea, index) => (
                    <li key={index}>{tarea.tarea}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
