import { clerkMiddleware } from "@clerk/express";

const clerk = clerkMiddleware({
  secretKey: process.env.CLERK_SECRET_KEY,
});

export default clerk;
