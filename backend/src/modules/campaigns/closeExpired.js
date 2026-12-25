import { prisma } from '../../config/db.js';

export async function closeExpiredCampaigns() {
  try {
    const now = new Date();
    const { count } = await prisma.campaign.updateMany({
      where: { status: 'ACTIVE', endsAt: { lte: now } },
      data: { status: 'CLOSED', closedAt: now },
    });
    if (count > 0) console.log(`Closed ${count} expired campaign(s)`);
  } catch (err) {
    console.error('Could not close expired campaigns:', err.message);
  }
}