# Dashboard Code

This folder contains the JavaScript for the static aggregate dashboard.

## What `dashboard.js` Does

- Loads `data/synthetic_aggregate.json`.
- Writes summary values into the page.
- Renders one bar per behavioral dimension.
- Suppresses counts below `min_public_cohort`.

## Privacy Rule

Dashboard code should only use aggregate, publication-approved data. Do not add raw
conversations, anonymized full transcripts, reviewer-only records, quotes, schools,
locations, or individual examples to the client.

## First Place To Edit

Edit `dashboard.js` for rendering behavior and `data/synthetic_aggregate.json` for
synthetic demo data. If real data is added later, it should come from the publishing
pipeline after review.
