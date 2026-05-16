import React from 'react';
import { Link } from 'react-router-dom';
import TaskList from '../components/TaskList';

const Home = () => {
    return (
        <div>
            <h1>Lista de Tarefas</h1>

            <Link to="/add-task">
                Adicionar Nova Tarefa
            </Link>

            <TaskList />
        </div>
    );
};

export default Home;