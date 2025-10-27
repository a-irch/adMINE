import * as fs from 'fs/promises';
import * as path from 'path';

export const getFolderSize = async (folderPath: string) : Promise<number> => {
    const entries = await fs.readdir(folderPath, { withFileTypes: true });

    const entryPromises = entries.map(async (entry) => {
        const fullPath = path.join(folderPath, entry.name);

        if (entry.isDirectory()) {
            return getFolderSize(fullPath);
        } else if (entry.isFile()) {
            const stats = await fs.stat(fullPath);
            return stats.size;
        }
        return 0;
    });
    const allSizes = await Promise.all(entryPromises);

    return allSizes.reduce((accumulator, currentSize) => accumulator + currentSize, 0);
}