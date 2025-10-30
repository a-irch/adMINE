import { readdirSync, statSync } from 'fs'
import * as path from 'path';

export const getFolderSize = (dir: string): number => {
    let total = 0
    const entries = readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)
      const stat = statSync(fullPath)
      total += stat.isDirectory() ? getFolderSize(fullPath) : stat.size
    }
    return total
  }