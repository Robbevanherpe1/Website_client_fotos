## Portfolio site (photographer + designer)

Beautiful, fast portfolio site with a **password-protected Admin editor** that writes to disk (**no database**).

### Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Content model

- **Site content**: `content/site.json`
- **Uploaded images**: `public/uploads/…`

### Admin login (no database)

1. Create `.env.local`:

```bash
cp .env.example .env.local
```

2. Generate a strong password hash:

```bash
npm run admin:hash
```

3. Put the printed `ADMIN_PASSWORD_BCRYPT_HASH=...` into `.env.local`.

4. Add a session secret to `.env.local`:

```bash
ADMIN_SESSION_SECRET=your-long-random-string
```

Then go to **Dev** in the footer (or `http://localhost:3000/admin`) and log in.

