# Deploying GAUNTLET (MongoDB Atlas + Vercel)

See the "Deploy" section of the README for the short version. Step-by-step:

1. MongoDB Atlas: create an M0 cluster, a `readWrite` user limited to the `jobtracker` database, allow `0.0.0.0/0` in Network Access, copy the connection string and add `/jobtracker` before the `?`.
2. Generate a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
3. Push the repo to GitHub. Never commit `.env`.
4. Vercel: Add New, Project, import the repo. Framework Preset **Other**, Root Directory `./`. Leave build settings alone.
5. Environment variables (Production and Preview): `MONGODB_URI`, `JWT_SECRET`, `TRUST_PROXY=1`.
6. Deploy, then check `https://<app>.vercel.app/api/health` returns `{"status":"ok"}`.
7. Open the site, create an account, add an application.
