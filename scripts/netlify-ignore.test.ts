import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

// Exit status of scripts/netlify-ignore.sh for a commit already on main: 0 skips the build, 1 builds.
const ignore = (ref: string) =>
	spawnSync('sh', ['scripts/netlify-ignore.sh'], { env: { ...process.env, COMMIT_REF: ref } })
		.status;

test('Netlify builds only commits that change the site, and English edits through the Action', () => {
	assert.equal(ignore('deee284'), 1, 'a page style change builds');
	assert.equal(ignore('eb2191e'), 1, 'the DeepL draft commit builds');
	assert.equal(ignore('3de1b75'), 0, 'an English edit is left to the Translate Action');
	assert.equal(ignore('c557ff4'), 0, 'a README change does not build');
	assert.equal(ignore('ec14afb'), 0, 'a script and its test do not build');
	assert.equal(ignore('0000000'), 1, 'a git error builds');
});
