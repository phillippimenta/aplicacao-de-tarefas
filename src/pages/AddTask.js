import React from 'react';
import { Link } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

const AddTask = () => {
    return (
        <div>
            <h1>Adicionar Tarefa</h1>

            <Link to="/">
                Voltar
            </Link>

            <TaskForm />
        </div>
    );
};

export default AddTask;