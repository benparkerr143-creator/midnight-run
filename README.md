# Midnight Run

## Setup from a phone
1. On github.com create a new repository `midnight-run` with a README (Public, so free Pages works).
2. Upload `midnight-run.zip` with Add file > Upload files, then commit.
3. Code > Codespaces > Create codespace on main. In the terminal run:
   `unzip -o midnight-run.zip && rm midnight-run.zip && git add -A && git commit -m "Phase 1" && git push`
4. Repo Settings > Pages > Source: GitHub Actions.
5. Actions tab > Deploy > Re-run (or Run) if it failed before step 4. The game link appears in the deploy job.

Test inside Codespaces: `npm install && npm run dev -- --host`
