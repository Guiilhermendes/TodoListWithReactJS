import useLocalStorageState from 'use-local-storage-state'
import { TASKS_KEY, TaskState, type Task } from "../models/task";

export default function useTask() {
    const [tasks, setTasks] = useLocalStorageState<Task[]>(TASKS_KEY, {
        defaultValue: []
    });

    function prepareTask() {
        setTasks([...tasks, {
            id: crypto.randomUUID(),
            title: "",
            state: TaskState.Creating
        }])
    }

    return {
        prepareTask
    }
}