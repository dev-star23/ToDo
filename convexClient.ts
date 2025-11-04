import { ConvexReactClient } from "convex/react";

// Get the Convex URL from environment variable
// For development, you can set this in .env.local or .env
// For production, set CONVEX_URL in your environment
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL || "";

if (!convexUrl) {
  console.warn(
    "EXPO_PUBLIC_CONVEX_URL is not set. Please configure your Convex deployment URL."
  );
}

export const convex = new ConvexReactClient(convexUrl);

