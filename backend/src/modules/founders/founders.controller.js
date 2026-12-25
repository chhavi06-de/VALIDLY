import { asyncHandler } from '../../utils/asyncHandler.js';
import * as service from './founders.service.js';

export const get = asyncHandler(async (req, res) => {
  const profile = await service.getProfile(req.user.id);
  res.json({ success: true, data: profile });
});

export const save = asyncHandler(async (req, res) => {
  const profile = await service.saveProfile(req.user.id, req.validated.body);
  res.json({ success: true, data: profile });
});