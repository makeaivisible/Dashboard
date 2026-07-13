# Dashboard Validation Scripts

`validate.mjs` checks that the static dashboard has a linked script and that the synthetic
aggregate data has a minimum cohort threshold of at least 5.

Run locally with:

```bash
node scripts/validate.mjs
```

Keep this check simple. It should catch accidental removal of the privacy threshold or
dashboard wiring.
