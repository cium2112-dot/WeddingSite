import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error('Usage: npm run hash-password -- "your-password"');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
console.log(hash);
console.log('\nAdd to .env as: ADMIN_PASSWORD_HASH="' + hash.replaceAll("$", "\\$") + '"');
console.log("(the backslashes before each $ are required — Next.js expands unescaped $-segments in .env files)");
