import { migrate } from "drizzle-orm/neon-http/migrator";
import { db } from ".";
import path from "path";

(async () => {
  try {
    await migrate(db, {
      migrationsFolder: path.join(__dirname, "/migrations"),
    });
    console.log("Migration completed ✅");
  } catch (err) {
    console.error("Error during migration: ", err);
    process.exit(1);
  }
})();
