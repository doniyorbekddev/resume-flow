import { createApp } from './app';
import { env } from './config/env';
import { prisma } from './lib/prisma';
import { closePdfBrowser } from './modules/pdf/pdf.service';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`[${env.APP_NAME} API] listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

async function shutdown(signal: string) {
  console.log(`[${env.APP_NAME} API] received ${signal}, shutting down...`);
  server.close(async () => {
    await closePdfBrowser();
    await prisma.$disconnect().catch(() => undefined);
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
