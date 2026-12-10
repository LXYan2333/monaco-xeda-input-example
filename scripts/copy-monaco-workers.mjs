import { copyFile, mkdir, readdir } from 'node:fs/promises';

const source = new URL('../node_modules/monaco-editor-workers/dist/workers/', import.meta.url);
const destination = new URL('../public/workers/', import.meta.url);
const workers = (await readdir(source)).filter(name => name.startsWith('editorWorker'));
if (!workers.length) throw new Error('Monaco editor worker files are missing');

await mkdir(destination, { recursive: true });
for (const name of workers) {
  await copyFile(new URL(name, source), new URL(name, destination));
}
