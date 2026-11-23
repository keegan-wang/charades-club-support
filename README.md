# Charades Club support and deck updates

[Support](https://keegan-wang.github.io/charades-club-support/) · [iPhone privacy policy](https://keegan-wang.github.io/charades-club-support/privacy.html)

To publish a deck to subscribed iPhones, export it from Charades Club and upload the JSON to [shared-decks/](https://github.com/keegan-wang/charades-club-support/upload/main/shared-decks). Use a lowercase filename with words separated by hyphens. Keep the filename to update the same deck. Each push validates the decks and deploys the static website and catalog on GitHub Pages. The app keeps its last successful download for offline play.

Run `node build.mjs` to build the site locally. The support site publishes only the catalog, privacy policy, and support information.
