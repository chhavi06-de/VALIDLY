import app from './app.js';
import { prisma } from './config/db.js';
import { env } from './config/env.js';
import { closeExpiredCampaigns } from './modules/campaigns/closeExpired.js';

const server = app.listen(env.PORT, () => {
  console.log(`Validly API running on http://localhost:${env.PORT}`);
});

closeExpiredCampaigns();
const expiryTimer = setInterval(closeExpiredCampaigns, 60 * 1000);

const shutdown = async () => {
  clearInterval(expiryTimer);
  server.close();
  await prisma.$disconnect();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);