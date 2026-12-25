import { prisma } from '../../config/db.js';
import { ApiError } from '../../utils/ApiError.js';

const select = {
  businessName: true,
  category: true,
  description: true,
  website: true,
  verificationStatus: true,
};

export async function getProfile(userId) {
  const profile = await prisma.founderProfile.findUnique({ where: { userId }, select });
  if (!profile) throw new ApiError(404, 'Business profile not found');
  return profile;
}

export async function saveProfile(userId, data) {
  const existing = await prisma.founderProfile.findUnique({ where: { userId } });

  // A rejected business goes back into the review queue when it is resubmitted.
  const resubmit = existing?.verificationStatus === 'REJECTED';

  return prisma.founderProfile.upsert({
    where: { userId },
    create: { userId, ...data },
    update: { ...data, ...(resubmit && { verificationStatus: 'PENDING' }) },
    select,
  });
}