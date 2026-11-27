import express from 'express';
import { renderPage, Result } from './page';

const app = express();
const port = process.env.PORT || 3000;
const functionUrl = process.env.FUNCTION_URL || 'http://localhost:7071';

app.get('/', (_req, res) => {
  res.send(renderPage());
});

app.get('/convert', async (req, res) => {
  const c = String(req.query.c ?? '');
  try {
    const response = await fetch(`${functionUrl}/api/convert?c=${encodeURIComponent(c)}`);
    if (!response.ok) {
      res.status(400).send(renderPage(undefined, 'Please enter a valid number.'));
      return;
    }
    const result = (await response.json()) as Result;
    res.send(renderPage(result));
  } catch (err) {
    console.error('Failed to call function:', err);
    res.status(502).send(renderPage(undefined, 'Could not reach the conversion service.'));
  }
});

app.listen(port, () => {
  console.log(`Web app listening on port ${port}, using function at ${functionUrl}`);
});
