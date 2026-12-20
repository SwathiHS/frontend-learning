import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('React entry point exists', () => {
    const html = readFileSync('index.html', 'utf8');
    assert.match(html, /id="root"/);
    assert.match(html, /src\/main\.tsx/);
});
