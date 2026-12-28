import { createApp } from './app.js';
import { env } from './shared/config/env.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`LawaMedHub server listening on port ${env.port}`);
});
