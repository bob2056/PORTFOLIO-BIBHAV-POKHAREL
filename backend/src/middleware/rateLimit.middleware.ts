import { Request, Response, NextFunction } from "express";

// Fixed-window, in-memory limiter: enough for a single API instance, resets on restart
export const rateLimit = (maxRequests: number, windowMs: number) => {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    hits.forEach((entry, ip) => {
      if (entry.resetAt <= now) hits.delete(ip);
    });

    const key = req.ip ?? "unknown";
    const entry = hits.get(key) ?? { count: 0, resetAt: now + windowMs };
    entry.count += 1;
    hits.set(key, entry);

    if (entry.count > maxRequests) {
      res.set("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
      res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
      return;
    }

    next();
  };
};
