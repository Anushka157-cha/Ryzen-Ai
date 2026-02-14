// API Route: Check if demo mode is enabled

import { NextApiRequest, NextApiResponse } from 'next';
import { isDemoMode } from '@/lib/demo-mode';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  res.status(200).json({ demoMode: isDemoMode() });
}
