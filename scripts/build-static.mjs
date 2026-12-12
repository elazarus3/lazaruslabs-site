import { buildGuides } from './guides.mjs';
import { copyFile, cp, mkdir, mkdtemp, realpath, rename, rm } from 'node:fs/promises';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(dirname(dirname(fileURLToPath(import.meta.url))));
const output = join(root, 'dist');
const existingOutput = await realpath(output).catch((error) => {
  if (error.code === 'ENOENT') return undefined;
  throw error;
});
if (existingOutput && normalize(existingOutput) !== normalize(output)) {
  throw new Error('The output directory points outside its expected location');
}
const staging = await mkdtemp(join(root, '.static-'));

try {
  for (const page of ['index.html', 'pricing.html', 'support.html', 'privacy.html', 'delete-my-data.html']) {
    await copyFile(join(root, page), join(staging, page));
  }
  await buildGuides(staging);
  await mkdir(join(staging, 'assets'));
  await cp(join(root, 'assets'), join(staging, 'assets'), { recursive: true });
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
} finally {
  await rm(staging, { recursive: true, force: true });
}
