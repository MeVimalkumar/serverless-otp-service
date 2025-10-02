import { Request, Response, Router } from 'express';
import getRedis from '../redis-client';

const router = Router();
const ttl = 5 * 60; // in seconds
router.post('/send-otp', async (req: Request, res: Response) => {
  try {
    const redis = await getRedis();
    const { phone } = req.body;

    if (!phone) return res.status(400).json({ error: 'Phone number required' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await redis.setex(`otp:${phone}`, ttl, otp);

    res.json({ message: 'OTP sent' });
  } catch (error) {
    console.error({ error });
    throw error;
  }
});

router.post('/verify-otp', async (req: Request, res: Response) => {
  try {
    const redis = await getRedis();
    const { phone, otp } = req.body;

    if (!phone || !otp) return res.status(400).json({ error: 'Phone & OTP required' });

    const storedOtp = await redis.get(`otp:${phone}`);

    if (storedOtp === otp) {
      await redis.del(`otp:${phone}`);
      return res.json({ success: true, message: 'OTP verified' });
    }

    return res.status(400).json({ success: false, message: 'Invalid OTP' });
  } catch (error) {
    console.error({ error });
    throw error;
  }
});

export default router;
