import React, {
    useState,
    useContext,
} from 'react';

import { TaskContext } from '../context/TaskContext';

const TaskForm = () => {
    const [title, setTitle] = useState('');

    const { addTask } = useContext(TaskContext);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title) return;

        addTask(title);

        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Digite a tarefa"
                value={title}
                onChange={(e) =>
                    setTitle(e.target.value)
                }
            />

            <button type="submit">
                Adicionar
            </button>
        </form>
    );
};

export default TaskForm;