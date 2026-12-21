# PauseAI Belgium site

- **Every push to `main` goes live** on pauseai.be through `.github/workflows/ftp-deploy.yml` (OVH hosting, SFTP, no deploy limit). Ask before pushing a change visitors would see.
- **No pull requests:** commit straight to `main`.
- **Keep the Netlify site, builds stopped.** It only hosts the Sveltia login (GitHub OAuth); a paused Netlify site would lock editors out.
