import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { user, session, account, verification } from "./schema";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, {
  schema: { user, session, account, verification },
});
