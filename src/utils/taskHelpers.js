// Filter tasks by status
export function filterByStatus(tasks, status) {
    return tasks.filter(task => task.status === status);
}

// Sort tasks by creation date (newest first)
export function sortByDate(tasks) {
    return [...tasks].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
}

// Count tasks by status
export function countByStatus(tasks) {
    return {
        todo: tasks.filter(task => task.status === 'todo').length,
        'in-progress': tasks.filter(task => task.status === 'in-progress').length,
        done: tasks.filter(task => task.status === 'done').length
    };
}

// Return a specific page of tasks
export function paginate(tasks, page = 1, limit = 5) {
    const startIndex = (page - 1) * limit;

    return tasks.slice(startIndex, startIndex + limit);
}