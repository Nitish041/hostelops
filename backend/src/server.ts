import { createApp } from './app';
import { env } from './config/env';
import { testDbConnection } from './config/db';

async function startServer() {
  try {
    await testDbConnection();
    // eslint-disable-next-line no-console
    console.log('Database connection established');
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to connect to database', error);
    process.exit(1);
  }

  const app = createApp();

  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on port ${env.port}`);
  });
}

void startServer();

