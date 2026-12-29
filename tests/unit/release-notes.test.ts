import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

describe('extract-release-notes', () => {
  it('preserves embedded H2 headings within a release section', async () => {
    const scriptUrl = new URL('../../scripts/extract-release-notes.mjs', import.meta.url);
    const previousArgv = process.argv;
    process.argv = [process.argv[0], 'extract-release-notes.mjs', '2.0.2'];
    const module = await import(/* @vite-ignore */ scriptUrl.href);
    const { extractReleaseNotes } = module;
    const changelog = readFileSync(
      fileURLToPath(new URL('../fixtures/release-notes/2.0.2/CHANGELOG.md', import.meta.url)),
      'utf8'
    );
    const notes = extractReleaseNotes(changelog, '2.0.2');
    process.argv = previousArgv;

    expect(notes).toContain('## Installation');
    expect(notes).not.toContain('## [2.0.1]');
  });
});
