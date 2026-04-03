import useLocalStorageState from 'use-local-storage-state'
import { TASKS_KEY, TaskState, type Task } from "../models/task";
import { delay } from '../helpers/utils';
import { useState } from 'react';

interface updateTaskProps {
    id: string;
    payload: {
        title: Task["title"]
    }
}

interface updateTaskStatusProps {
    id: string;
    concluded: boolean 
}

export default function useTask() {
    const [tasks, setTasks] = useLocalStorageState<Task[]>(TASKS_KEY, {
        defaultValue: []
    });
    const [isUpdatingTask, setIsUpdatingTask] = useState(false);
    const [isDeletingTask, setIsDeletingTask] = useState(false);

    function prepareTask() {
        setTasks([...tasks, {
            id: crypto.randomUUID(),
            title: "",
            state: TaskState.Creating
        }])
    }

    async function updateTask({id, payload}: updateTaskProps) {
        setIsUpdatingTask(true);
        await delay(1000);

        setTasks(tasks.map(task => task.id === id ? {...task, state: TaskState.Created, ...payload} : task));
        setIsUpdatingTask(false);
    }

    function updateTaskStatus({id, concluded}: updateTaskStatusProps) {
        setTasks(tasks.map(task => task.id === id ? {...task, concluded} : task));
    }

    async function deleteTask(id: string) {
        setIsDeletingTask(true);
        await delay(1000);

        setTasks(tasks.filter(task => task.id !== id));
        setIsDeletingTask(false);
    }

    return {
        prepareTask,
        updateTask,
        updateTaskStatus,
        deleteTask,
        isUpdatingTask,
        isDeletingTask
    }
}