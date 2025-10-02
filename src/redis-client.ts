import { GetParameterCommand, SSMClient } from '@aws-sdk/client-ssm';
import dotenv from 'dotenv';
import Redis from 'ioredis';

dotenv.config();

let redis: Redis | null = null;
let redisUrl = process.env.REDIS_URL;

async function getRedis() {
  try {
    if (redis) return redis;

    if (!redisUrl) {
      const ssm = new SSMClient({ region: process.env.AWS_REGION! });

      const res = await ssm.send(
        new GetParameterCommand({
          Name: '/otp-service/redis-url',
          WithDecryption: true,
        }),
      );

      redisUrl = res.Parameter?.Value;
    }

    if (!redisUrl) throw new Error('REDIS_URL is not defined in environment variables');
    redis = new Redis(redisUrl);

    return redis;
  } catch (error) {
    console.error({ error });
    throw error;
  }
}

export default getRedis;
