# Third-party components and game ownership

## Scope of the project license

The [MIT License](LICENSE) applies only to original Syx Browser code, scripts,
and documentation for which the project holds copyright. It excludes Songs of
Syx, game screenshots and other game materials, CheerpJ, and all third-party
code and dependencies. Third-party components remain subject to their own
terms and notices. The project makes no MIT grant for material whose ownership
or provenance has not been established.

## Songs of Syx

Songs of Syx and its assets belong to Gamatron AB and their respective rights
holders. A purchased copy must be installed locally. No original game JAR,
asset files, saves, decompiled dumps or generated patched game classes are
included in this source repository. The [main-menu screenshot](docs/screenshots/main-menu.png)
illustrates the adapter running the game and is outside the project's MIT grant.
Rights to the depicted artwork and other game materials remain with their
respective holders.

## CheerpJ

The pages load CheerpJ 4.3 (and separate experimental comparison pages may load
5.0) from Leaning Technologies' CDN. It is not bundled or relicensed by this
project. Its vendor's terms apply: https://cheerpj.com/.

## PNG support

PNG decoding uses pngjs, built locally with Browserify. The generated
`vendor/pngjs.js` is deliberately excluded from this repository because the
previous development bundle contained additional transitive dependencies whose
complete version-specific license inventory was not retained. Install from npm
and retain the licenses of all resolved dependencies for any redistributed bundle.
The separate [pngjs MIT notice](vendor/pngjs-LICENSE) records its attribution.

## Java compatibility APIs

The `org.lwjgl` package tree implements the subset of the LWJGL API used by this
adapter. Package names describe the compatibility boundary; this repository does
not ship the full LWJGL runtime. The `snake2d` classes are browser-specific
replacement adapters. Game-dependent patches are generated only on the user's
machine and must not be uploaded with releases.
The project license covers only original adapter implementations owned by the
project. Matching a package name or API does not grant rights to upstream code
or any portions derived from it.
