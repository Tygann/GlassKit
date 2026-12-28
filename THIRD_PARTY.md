# Third-party materials

The offline optical engine and frosted material are based on MIT-licensed upstream source, pinned exactly:
- Bilal Abdullah Gürşen, [liquid-glass](https://github.com/bilalgursen/liquid-glass/tree/38ed8b9b2792e80cc6878230f395318a9c1d4d61), MIT, [exact notice](licenses/liquid-glass-MIT.txt).
- [unzoid/liquid-glass, commit 918891d](https://github.com/unzoid/liquid-glass/tree/918891d), MIT, including Glass HQ, unzoid, ktiays's UiUi, IPR and Respring, [exact notice](licenses/liquid-glass-frosted-MIT.txt).

The original renderer source blobs are retained unmodified for reproducible development; GlassKit's build-time adapter and checked-in pixels use only fixed synthetic textures. Runtime does not import the renderer, React, WebGL, or inspect page content. No user images, app-specific UI, Apple design resource images, or credentials are included. Upstream MIT notices remain applicable to their components and any substantial redistributed portion. GlassKit first-party code is copyright Tyler Keegan; public source access does not create an additional license grant.
