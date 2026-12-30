import { readFile, writeFile, rename } from 'node:fs/promises';

export async function readJson(path, fallback) {
    try {
        const content = await readFile(path, 'utf-8');
        return JSON.parse(content);

    } catch (error) {
        if (error.code === 'ENOENT') {
            return fallback;
        }

        if (error instanceof SyntaxError) {
            throw new Error(`Invalid JSON in file: ${path}`);
        }

        throw error;
    }
}

export async function writeJson(path, data) {
    const tempPath = `${path}.tmp`;

    const content = JSON.stringify(data, null, 2);

    await writeFile(tempPath, content, 'utf-8');
    await rename(tempPath, path);
}