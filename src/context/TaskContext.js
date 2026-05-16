import React, { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);

    // Carrega tarefas do localStorage
    useEffect(() => {
        const storedTasks =
            JSON.parse(localStorage.getItem('tasks')) || [];

        setTasks(storedTasks);
    }, []);

    // Salva tarefas no localStorage
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // Adicionar tarefa
    const addTask = (title) => {
        const newTask = {
            id: Date.now(),
            title,
        };

        setTasks([...tasks, newTask]);
    };

    // Remover tarefa
    const removeTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    // Editar tarefa
    const editTask = (id, newTitle) => {
        setTasks(
            tasks.map(task =>
                task.id === id
                    ? { ...task, title: newTitle }
                    : task
            )
        );
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                removeTask,
                editTask,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
};