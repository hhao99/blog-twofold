import { drizzle } from "drizzle-orm/libsql";

const db = drizzle({
    connection: {
        url: process.env.DATABASE_URL!||"file:./dev.db"
    }
})
export { db };