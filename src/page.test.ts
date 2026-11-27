import test from 'node:test';
import assert from 'node:assert';
import { renderPage } from './page';

test('shows a formatted result', () => {
  const html = renderPage({ celsius: 25, fahrenheit: 77 });
  assert.match(html, /25\.0 °C = 77\.0 °F/);
});

test('shows an error', () => {
  assert.match(renderPage(undefined, 'Oops'), /Oops/);
});
