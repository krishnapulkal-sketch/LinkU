# Fix: MongoDB Atlas Connection (ECONNREFUSED)

The error `querySrv ECONNREFUSED _mongodb._tcp.cluster0...` means one of two things:

## Most Common Fix — Network Access Allowlist

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Click your project → **Network Access** (left sidebar)
3. Click **+ ADD IP ADDRESS**
4. Click **ALLOW ACCESS FROM ANYWHERE** → it fills `0.0.0.0/0`
5. Click **Confirm**
6. Wait ~30 seconds for it to propagate
7. Restart your dev server: `npm run dev`

This is the #1 cause of ECONNREFUSED. Atlas blocks all IPs by default.

---

## Check Your Connection String Format

In `.env.local`, your `MONGODB_URI` must look exactly like this:

```
MONGODB_URI=mongodb+srv://krishna:mypassword123@cluster0.a8sgmov.mongodb.net/linku?retryWrites=true&w=majority
```

**Common mistakes:**
- `<password>` still in the string (replace it with your actual password)
- `<username>` still in the string
- Missing `/linku` database name at the end
- Extra spaces or quotes around the value

---

## Get the Correct Connection String

1. [cloud.mongodb.com](https://cloud.mongodb.com) → your cluster
2. Click **Connect** button
3. Choose **Drivers**
4. Select **Node.js** / version **5.5 or later**
5. Copy the string — it looks like:
   ```
   mongodb+srv://krishna:<password>@cluster0.a8sgmov.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. Add `/linku` before the `?`:
   ```
   mongodb+srv://krishna:mypassword@cluster0.a8sgmov.mongodb.net/linku?retryWrites=true&w=majority
   ```
8. Paste into `.env.local`

---

## The Duplicate Index Warning

```
[MONGOOSE] Warning: Duplicate schema index on {"email":1}
```

This is **harmless** — it's caused by Next.js hot-reloading re-evaluating the schema in development. It does not affect functionality or data. It will not appear in production.

---

## Test Your Connection

Run this one-liner to test the URI before starting the app:

```bash
node -e "
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI)
  .then(() => { console.log('✅ Connected!'); process.exit(0); })
  .catch(e => { console.error('❌', e.message); process.exit(1); });
" 
```

(Run after `npm install` in the linku folder)
