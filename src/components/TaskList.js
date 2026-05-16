import React, {
    useContext,
    useState,
} from 'react';

import { TaskContext } from '../context/TaskContext';

const TaskList = () => {
    const {
        tasks,
        removeTask,
        editTask,
    } = useContext(TaskContext);

    const [editingId, setEditingId] = useState(null);
    const [newTitle, setNewTitle] = useState('');

    const startEdit = (task) => {
        setEditingId(task.id);
        setNewTitle(task.title);
    };

    const saveEdit = (id) => {
        editTask(id, newTitle);

        setEditingId(null);
        setNewTitle('');
    };

    return (
        <div>
            {tasks.map(task => (
                <div key={task.id}>
                    {editingId === task.id ? (
                        <>
                            <input
                                value={newTitle}
                                onChange={(e) =>
                                    setNewTitle(e.target.value)
                                }
                            />

                            <button
                                onClick={() =>
                                    saveEdit(task.id)
                                }
                            >
                                Salvar
                            </button>
                        </>
                    ) : (
                        <>
                            <p>{task.title}</p>

                            <button
                                onClick={() =>
                                    startEdit(task)
                                }
                            >
                                Editar
                            </button>

                            <button
                                onClick={() =>
                                    removeTask(task.id)
                                }
                            >
                                Excluir
                            </button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default TaskList;