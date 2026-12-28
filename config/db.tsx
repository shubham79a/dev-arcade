import dns from "node:dns";
import { drizzle } from "drizzle-orm/neon-http";

// Prefer IPv4 to avoid slow/hung IPv6 TLS handshakes to Neon & Clerk on Windows/ISPs
dns.setDefaultResultOrder("ipv4first");

export const db = drizzle(process.env.DATABASE_URL!);
