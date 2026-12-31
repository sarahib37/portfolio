
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

let contactLimiter: Ratelimit | null = null;

export function getContactLimiter() {
  if (contactLimiter) return contactLimiter;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis environment variables are missing.");
  }

  contactLimiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "15 m"),
    prefix: "portfolio:contact",
  });

  return contactLimiter;
}
