import { formatTemp } from 'azure-gh-od-tempconv-lib';

export interface Result {
  celsius: number;
  fahrenheit: number;
}

export function renderPage(result?: Result, error?: string): string {
  let message = '';
  if (result) {
    message = `<p class="result">${formatTemp(result.celsius, 'C')} = ${formatTemp(result.fahrenheit, 'F')}</p>`;
  } else if (error) {
    message = `<p class="error">${error}</p>`;
  }

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>TempConv</title>
    <style>
      body { font-family: sans-serif; max-width: 400px; margin: 40px auto; }
      .result { font-size: 1.5em; color: green; }
      .error { color: red; }
    </style>
  </head>
  <body>
    <h1>Temperature Converter</h1>
    <form action="/convert" method="get">
      <input name="c" type="number" step="any" placeholder="Celsius" required>
      <button type="submit">Convert</button>
    </form>
    ${message}
  </body>
</html>`;
}
