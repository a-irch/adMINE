import { eq } from "drizzle-orm";
import { db } from "../src/db";
import { users } from "../src/db/schema";
import bcrypt from "bcrypt";

const initDatabase = async () => {
  console.log("Initializing database ...");

  try {
      const existing = await db.select().from(users).where(eq(users.username, "admine")).get();

      if (!existing) {
        const hash = await bcrypt.hash("changeme", 10);
        
        await db.insert(users).values({
          username: "admine",
          passwordHash: hash,
          role: "admin",
          changePassword: true
        }).run();

        console.log("Default user 'admine' well added (password : changeme).")
      } else {
        console.log("Default user 'admine' already exist.")
      }
    } catch (e: any) {
      console.log("[ERROR] : ", e.message);
      process.exit(1);
    }
}

initDatabase();