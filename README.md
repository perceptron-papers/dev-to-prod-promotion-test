# Dev-to-prod promotion test

The smallest Floo app that proves what a promotion moves: reports its code release marker and APP_LABEL env var, stores notes in managed Postgres.

The code behind the Perceptron Papers paper [Dev-to-prod promotion test](https://perceptronpapers.com/posts/dev-to-prod-promotion-test), published here automatically when an editor approved the submission. What is in this repo is the validated tree from the submitted archive, not the raw archive: the exact files the desk's validation extracted, scanned and hashed.

- Article: https://perceptronpapers.com/posts/dev-to-prod-promotion-test
- Runs on: Node 22 on Floo: hosted deploy, managed Postgres, floo promote
- Perceptron submission 99642e6a-0fac-461f-8eeb-b22a41463a6f (marker line: repo publishing checks for it, do not remove)

## Validation

Archive code.zip, sha256 450ac57b0ffd3958..., validated 2026-12-09T00:57:01.784Z. 6 files in the validated tree.

- extract: passed. 6 files extracted under the size and path guards; 0 entries excluded.
- secret scan: passed. No known secret patterns or secret-bearing filenames in the extracted files.
- structure: passed. package.json found (perceptron-promotion-test); scripts: migrate, start.
- build smoke: skipped. Submitted code is never executed in the web service. Install, build and run checks belong to a sandbox runner, which is not wired in yet.

## Run it

This is a Node project. Install its dependencies, then use its declared scripts: `npm run migrate`, `npm run start`.
