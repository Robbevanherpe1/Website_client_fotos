import bcrypt from "bcryptjs";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
const password = await rl.question("Admin password (will be hashed): ");
rl.close();

if (!password || password.trim().length < 10) {
  console.error("Use a longer password (at least 10 characters).");
  process.exit(1);
}

const hash = await bcrypt.hash(password.trim(), 12);
console.log("\nPut this in .env.local:");
console.log(`ADMIN_PASSWORD_BCRYPT_HASH=${hash}`);
