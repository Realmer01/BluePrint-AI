// Adds credits to a user's balance, e.g. for the /test-login test account:
//   npm run add-credits -- blueprint-demo-test@example.com 10
// The user must have signed in once so their row exists. Uses the database in .env.local.
import { config } from 'dotenv';
import { eq, sql } from 'drizzle-orm';

config({ path: ['.env.local', '.env'] });

async function main() {
    const [email, amountArg = '10'] = process.argv.slice(2);
    const amount = Number(amountArg);
    if (!email || !Number.isInteger(amount) || amount < 1) {
        console.error('Usage: npm run add-credits -- <email> [credits to add, default 10]');
        process.exit(1);
    }

    // configs/db reads the connection string when it loads, so import it after .env is loaded
    const { db } = await import('../configs/db');
    const { usersTable } = await import('../configs/schema');

    const result = await db.update(usersTable)
        .set({ credits: sql`COALESCE(${usersTable.credits}, 0) + ${amount}` })
        .where(eq(usersTable.email, email))
        .returning({ email: usersTable.email, credits: usersTable.credits });

    if (result.length == 0) {
        console.error(`No user with email ${email}. They need to sign in once first.`);
        process.exit(1);
    }
    console.log(`Added ${amount} credits. ${result[0].email} now has ${result[0].credits}.`);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
