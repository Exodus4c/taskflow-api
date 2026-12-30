import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { readJson, writeJson } from '../src/utils/jsonUtils.js';

const TASKS_FILE = fileURLToPath(
    new URL('../data/tasks.json', import.meta.url)
);
export async function getTasks() {
    return await readJson(TASKS_FILE, []);
}

export async function addTask(title, priority = 'medium') {
    const tasks = await getTasks();

    const newTask = {
        id: randomUUID(),
        title,
        status: 'todo',
        priority,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    await writeJson(TASKS_FILE, tasks);

    return newTask;
}

export async function updateTaskStatus(id, status) {
    const tasks = await getTasks();

    const task = tasks.find(task => task.id === id);

    if (!task) {
        throw new Error(`Task with ID "${id}" was not found.`);
    }

    task.status = status;

    await writeJson(TASKS_FILE, tasks);

    return task;
}

export async function deleteTask(id) {
    const tasks = await getTasks();

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        throw new Error(`Task with ID "${id}" was not found.`);
    }

    const [deletedTask] = tasks.splice(taskIndex, 1);

    await writeJson(TASKS_FILE, tasks);

    return deletedTask;
}