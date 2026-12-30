
import {
    addTask,
    getTasks,
    updateTaskStatus,
    deleteTask
} from './taskStore.js';

import {
    filterByStatus,
    sortByDate,
    countByStatus,
    paginate
} from '../src/utils/taskHelpers.js';

const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['todo', 'in-progress', 'done'];

async function main() {
    const [command, ...args] = process.argv.slice(2);

    try {
        switch (command) {
            case 'add': {
                const title = args[0]?.trim();
                const priority = args[1] || 'medium';

                if (!title) {
                    throw new Error('Please provide a task title.');
                }

                if (!VALID_PRIORITIES.includes(priority)) {
                    throw new Error(
                        'Priority must be low, medium, or high.'
                    );
                }

                const task = await addTask(title, priority);

                console.log('Task created successfully!');
                console.log(task);
                break;
            }

            case 'list': {
                const status = args[0];
                const page = Number(args[1] || 1);
                const limit = Number(args[2] || 5);

                if (status && !VALID_STATUSES.includes(status)) {
                    throw new Error(
                        'Status must be todo, in-progress, or done.'
                    );
                }

                if (
                    !Number.isInteger(page) ||
                    !Number.isInteger(limit) ||
                    page < 1 ||
                    limit < 1
                ) {
                    throw new Error(
                        'Page and limit must be positive integers.'
                    );
                }

                let tasks = await getTasks();

                if (status) {
                    tasks = filterByStatus(tasks, status);
                }

                tasks = sortByDate(tasks);

                const counts = countByStatus(tasks);
                const displayedTasks = paginate(tasks, page, limit);

                console.log('\nTask Summary:');
                console.log(counts);

                console.log(`\nTasks (Page ${page}):`);

                if (displayedTasks.length === 0) {
                    console.log('No tasks found.');
                } else {
                    console.table(displayedTasks);
                }

                break;
            }

            case 'done': {
                const id = args[0];

                if (!id) {
                    throw new Error('Please provide a task ID.');
                }

                const task = await updateTaskStatus(id, 'done');

                console.log(`Task "${task.title}" marked as done.`);
                break;
            }

            case 'delete': {
                const id = args[0];

                if (!id) {
                    throw new Error('Please provide a task ID.');
                }

                const task = await deleteTask(id);

                console.log(`Task "${task.title}" deleted successfully.`);
                break;
            }

            default:
                throw new Error(
                    'Unknown command. Use: add, list, done, or delete.'
                );
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
    }
}

main();
