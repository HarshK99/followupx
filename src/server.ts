import app from './app';
import { CONFIG } from './common/config';

const start = async () => {
  try {
    await app.listen({ port: CONFIG.PORT, host: '0.0.0.0' });
    console.log(`Server listening on port ${CONFIG.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();