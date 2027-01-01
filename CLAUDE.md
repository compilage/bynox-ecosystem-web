# Working on this repository

The live site is https://bynox.compilage.com. Every push to `main` publishes it, so `main` holds only finished,
reviewed work.

## Branches and pull requests

- Never commit or push to `main`, not even small fixes. All changes start on a new branch from the latest `main`:
  `feature/…`, `fix/…`, `docs/…` or `chore/…`.
- Finished work reaches `main` only through a pull request, after a proper review.
- Before opening a pull request, `npm run lint` and `npm run build` must pass, and the change must be looked at
  in the browser at phone and desktop size, in both themes.
- The pull request says what changed, why, and how it was checked.
- Claude does not approve or merge pull requests. The repository owner does, after the review.
- If a push to `main` seems necessary, for example in an emergency, ask the owner first.

See `README.md` for the structure of the project.
