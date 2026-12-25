import { prisma } from '../../config/db.js';

export async function upsertProfile(userId, data) {
  return prisma.consumerProfile.upsert({
    where: { userId },
    update: data,
    create: { userId, ...data },
  });
}

export async function getProfile(userId) {
  const profile = await prisma.consumerProfile.findUnique({ where: { userId } });
  // New consumers have no profile yet. Return an empty one instead of a 404.
  return profile ?? { userId, interests: [] };
}