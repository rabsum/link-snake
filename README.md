# link-snake

A neon Snake arcade game where each run becomes a short link and the leaderboard lives in a Pantry JSON bucket.

## Live demo

After publishing, the site is served from GitHub Pages (GitHub Actions source).

## Development

```bash
test -f index.html && grep -qi '<title>' index.html && for f in *.js; do node --check "$f" || exit 1; done
```

## Status

- Implementation complete and passes the test command.

## License

MIT