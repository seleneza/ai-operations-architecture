# Local verification

- 12 Python unit tests passed: seven original-function tests and five harness tests.
- All four extracted function hashes match the source manifest.
- Eight fictional scenarios generated; seven alternate paths exercised through the browser, plus default rendering.
- The source-code disclosure toggle works.
- Text scan found no private local/iCloud paths, known private project/person names, email addresses or common credential patterns. This is a targeted check, not a guarantee against every possible secret format.
- Files were newly constructed; no operational database, conversation export, source screenshot, configuration or Git history copied.
- No model call, live collection or production write performed. No public release.

Browser scenes are computed locally at build time. The displayed model-call count of zero applies only to this demo.
