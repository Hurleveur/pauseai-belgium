# PauseAI Belgium site

- **Deploys are rationed.** Netlify free plan: 300 credits a month, 15 per production deploy (20 deploys), site paused at zero, no paying. Every push that builds needs his yes, asked with what it ships and the credits left.
- **Push only what visitors need now.** Batch the rest into the next approved deploy; preview locally (`npm run dev`) instead of deploying to look.
- **`scripts/netlify-ignore.sh` decides what builds** (README "Deploys"). A push whose last commit is docs, CI, scripts or tests does not build; `[skip netlify]` in the message skips too.
- **An English content edit deploys once,** through the Translate Action, not on push.
