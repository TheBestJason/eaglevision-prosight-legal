# EagleVision ProSight — site and policies

> **Since 27 Dec 2026 these pages are published as part of www.dimitec.ca.** Edit and push here as before,
> then run `./deploy.sh` in `C:/Projects/dimitec-site`. Without that, a change does not reach visitors.

Serves <https://prosight.dimitec.ca> on GitHub Pages.

`privacy.html` and `terms.html` are **generated**, not hand-written. They come
from the app's own `LegalContent.kt` via `LegalPageGeneratorTest`, so the
published policy cannot say anything different from the text a user agrees to
inside the app. Do not edit them here — change the app and re-run:

    ./gradlew testProsightDebugUnitTest --tests "*LegalPageGeneratorTest*"

`index.html` is the product home page, which Google's OAuth consent screen and
Play both ask for. Its copy tracks `docs/PLAY-LISTING.md` in the app repo.

WhataBaby has its own repository, for the same reason this one exists: GitHub
Pages serves one custom domain per repository, so two products sharing one
repository means one of them lives under the other's hostname.
