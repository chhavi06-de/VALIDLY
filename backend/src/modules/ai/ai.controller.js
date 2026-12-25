import { asyncHandler } from '../../utils/asyncHandler.js';
import { getCampaignResults } from '../campaigns/campaigns.service.js';
import { scoreDemand } from '../campaigns/demand.js';
import { generateInsights } from './ai.service.js';

export const insights = asyncHandler(async (req, res) => {
  // getCampaignResults also checks that this founder owns the campaign.
  const results = await getCampaignResults(req.validated.params.id, req.user.id);
  const data = await generateInsights({ ...results, demand: scoreDemand(results) });
  res.json({ success: true, data });
});