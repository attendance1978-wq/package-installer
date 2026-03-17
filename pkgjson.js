import { readFile } from 'fs/promises';
import { join } from 'path';

export async function readPackageJson(cwd = process.cwd()) {
  try {
    const content = await readFile(join(cwd, 'package.json'), 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}
