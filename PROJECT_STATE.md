# Nate Audio - Project State

## Status

**Project:** Nate Audio  
**Repository:** `nateaudio.github.io`  
**Platform:** GitHub Pages / Jekyll  
**Live site:** `https://nateaudio.github.io/`  
**Current phase:** Desktop redesign COMPLETE and FROZEN. Next phase is deliberate mobile simplification, followed by final repository cleanup/audit.  
**Development status:** The current desktop site is published, synced to OneDrive, committed to Git, and considered the known-good visual baseline.

## 1. Project Purpose

Nate Audio is a personal music portfolio and blog for music, composition, and sound-design work, particularly work related to games, podcasts, streams, interactive media, and independent creative projects.

The site should remain:

- lightweight
- personal
- visually distinctive
- simple to navigate
- reliable
- maintainable
- easy to update

The site intentionally uses a custom synthwave/retro identity rather than a generic portfolio template.

## 2. Core Design Principle

The current desktop site succeeds because it is simple in information architecture while visually atmospheric.

The four-page/section experience is intentionally:

1. Home
2. Portfolio
3. Blog
4. Contact

Preserve the four-section simplicity.

The visual system should support the content rather than add unnecessary interface complexity. Large areas of negative space are intentional.

## 3. Source of Truth and Development Workflow

The authoritative development copy is the local Git repository:

`C:\Users\nwn27\Documents\Projects\nateaudio.github.io`

A OneDrive copy exists only as a Copilot review checkpoint:

`C:\Users\nwn27\OneDrive\Projects\nateaudio.github.io`

The OneDrive copy is **not** an independent development repository and should not be edited separately.

### Important Copilot baseline rule

When reconstructing Nate Audio state, use:

1. directly attached current local files, when provided;
2. otherwise the synchronized `OneDrive\Projects\nateaudio.github.io` checkpoint.

**Ignore Microsoft Copilot Chat Files when identifying the Nate Audio baseline.** Old generated/downloaded copies there can create false version conflicts.

Normal development direction:

`Local repo -> Git history -> OneDrive review checkpoint`

Publishing direction:

`Local Git repo -> GitHub -> GitHub Pages`

## 4. OneDrive Checkpoint Workflow

From the repository root:

```powershell
.\sync-to-onedrive.ps1
```

The script mirrors the local source into:

`C:\Users\nwn27\OneDrive\Projects\nateaudio.github.io`

The helper excludes generated/unnecessary development directories such as `.git`, `_site`, `vendor`, and `node_modules`.

A successful Robocopy run updates the local OneDrive folder. The OneDrive desktop application must also be running for that checkpoint to upload to the OneDrive cloud.

## 5. Git / Publishing Workflow

Before work:

```powershell
git status
```

Known-good checkpoint/publish workflow:

```powershell
git add .
git status
git commit -m "Describe the checkpoint"
git status
.\sync-to-onedrive.ps1
git push
```

Then verify the published site and use `Ctrl+F5` when validating meaningful CSS/JavaScript visual changes. Browser caching and LiveReload can otherwise make an old visual state appear current.

## 6. Current Architecture

Nate Audio remains a small custom Jekyll site hosted with GitHub Pages.

### `index.html`

Homepage structure and section content:

- navigation
- Home/Hero
- Portfolio
- Blog preview
- Contact
- SoundCloud embeds
- audio element
- script/style includes

### `css/style.css`

Main/shared styling:

- design tokens and palette
- navigation
- Hero
- shared cards/components
- general responsive rules
- Blog/Contact base presentation
- standalone blog/content-page styling

Do not casually fold experimental section-specific positioning back into this file just for neatness.

### `css/portfolio.css`

Portfolio-specific desktop composition and interactive photo-stack presentation.

### `css/blog.css`

Blog-specific desktop composition. It intentionally art-directs the card staircase using explicit offsets.

Known-good desktop values currently include:

- `.blog-grid` vertical offset: `top: 50px`
- card vertical gap: `46px`
- horizontal staircase: `7%`, `31%`, `55%`
- `.blog-all` base margin-top: `92px`
- `.blog-all` visual offset: `top: 150px`

These values were tuned visually and are intentional. Do not normalize them merely because they look like large or unusual CSS numbers.

### `css/contact.css`

Contact-specific desktop composition. Current intention is to keep Contact extremely simple and move the existing content block upward while the envelope occupies the lower-right grid.

### `js/grid.js`

Owns the shared environmental perspective grid and horizon.

Keep this separate from section landmarks.

### `js/landmark.js`

Owns section-specific decorative/environmental SVG artwork:

- Home segmented neon sun
- Portfolio neon treble clef
- Blog retro computer/terminal
- Contact neon envelope

### `js/main.js`

Owns Home interactive/audio-reactive behavior:

- musical-note idle constellation
- audio playback interaction
- staff/traveling-note animation
- audio analysis/reactive graphics
- Hero/navigation response

### Blog architecture

`_posts/`, `blog/index.md`, and `_layouts/default.html` remain the Jekyll content system.

New real blog writing is a future content project. Existing posts currently provide working/filler content and prove the publishing/layout workflow.

## 7. Current Visual Language - FROZEN

The desktop design language is now established.

Preserve:

- very dark midnight/near-black background
- restrained cyan, violet, and magenta accents
- subtle neon bloom rather than heavy glow everywhere
- full-width perspective grid
- shared horizon line
- large intentional negative space
- four section-specific visual landmarks
- music-note motif on Home
- sparse interface/content presentation

### Landmark rendering language

The clef became the reference standard for the other neon landmarks.

General visual hierarchy:

1. coherent underlying geometry
2. soft violet bloom
3. magenta chromatic echo
4. crisp violet structural line/tube
5. selective thin cyan highlight
6. dark/translucent interiors where appropriate

The goal is **precise geometry with fuzzy neon color**, not fuzzy/ambiguous geometry.

## 8. Desktop Home - FROZEN / KNOWN GOOD

Desktop Home is complete.

Preserve:

- current `NATE AUDIO` Hero hierarchy
- Composer / Sound Designer / Musician subtitle
- tagline
- fixed perspective grid and horizon
- large negative-space sky
- musical-note constellation acting as the star field
- interactive note trigger near `...listen closely`
- existing audio-reactive visualizer behavior
- segmented neon synthwave sun on the right

### Home sun

The final sun intentionally:

- uses broad horizontal segmented bands with true empty breaks
- breaks the outer neon outline at the same horizontal gaps
- uses a dark/subtle band fill rather than a bright solid disk
- uses violet/magenta/cyan neon treatment consistent with the other landmarks
- sits visually on the horizon

**Important known-good desktop position:**

```css
top: calc(57% - 220px);
```

`220px` was explicitly visually tested and approved. Do not move the desktop sun unless intentionally redesigning it or fixing a real regression.

## 9. Desktop Portfolio - FROZEN / KNOWN GOOD

Desktop Portfolio is complete and should not be redesigned casually.

Preserve:

- three featured SoundCloud works
- artwork-forward SoundCloud visual players
- dark synthwave "instant-photo" framing
- deliberately overlapping loose card cluster
- different subtle card rotations
- title/meta caption areas beneath players
- interacting with a card brings that card visually to the front
- active/hovered card receives restrained cyan/blue highlighting
- interaction remains a distinctive Portfolio feature
- large line-art neon treble clef on the right
- substantial negative space

Do **not** convert the cluster into three ordinary equal cards or a neat staircase unless the user explicitly requests a redesign.

### Future Portfolio maintenance

A likely future task is replacing/updating featured song links or SoundCloud tracks. When doing so:

- preserve the approved visual composition and interaction
- change only the requested track/link/content data where possible
- verify artwork-forward SoundCloud mode remains intact
- test playback after link changes

## 10. Desktop Blog - FROZEN / KNOWN GOOD

Desktop Blog is complete.

Preserve:

- centered `Blog` heading and subtitle high in the sky
- three Blog cards
- existing subtle cyan/blue hover highlight on cards
- strong top-left to bottom-right staircase
- Blog computer landmark in the lower-left grid
- middle card positioned around the horizon transition
- third card in the grid/floor area
- `VIEW ALL POSTS` centered substantially below the card staircase
- automatic Jekyll recent-post behavior
- Blog index and individual post functionality

The Blog computer is intentionally somewhat abstract and uses the same neon visual family as the clef.

The desktop staircase offsets in `blog.css` are art direction, not accidental technical debt.

## 11. Desktop Contact - FROZEN / KNOWN GOOD

Desktop Contact is complete.

Preserve:

- very simple centered Contact content
- collaboration invitation text
- working email link
- content shifted upward into the sky
- large amount of negative space
- neon envelope in the lower-right grid

### Envelope landmark

The final envelope was rebuilt from clean front-facing envelope geometry and the complete object is then transformed for perspective.

This corrected earlier geometry problems caused by manually drawing an already-perspectivized envelope and then applying additional CSS perspective.

Preserve:

- clean envelope silhouette
- realistic flap relationship
- lower fold lines that stop short rather than incorrectly forcing every fold to converge at the seal
- small seal detail
- clef-style layered neon rendering
- lower-right placement below the horizon

## 12. Desktop Responsive Behavior - KNOWN GOOD

Desktop was visually tested at both a narrower/half-screen browser width and a very wide full-screen TV/monitor viewport.

The compositions scale in a visually pleasing way across those desktop widths.

Large negative space on wide screens is intentional and should not be "filled in" simply because room exists.

Desktop Home, Portfolio, Blog, and Contact are now considered **FROZEN**.

## 13. Mobile - NEXT PHASE

Current mobile behavior was tested on a real phone and is not yet considered finished.

The desktop composition is intentionally theatrical and should **not** simply be squeezed into a narrow viewport.

### Mobile philosophy

**Preserve the identity. Remove unnecessary desktop complexity.**

The mobile version should feel like the same Nate Audio site, but intentionally simpler.

### Things the user explicitly wants to preserve on mobile

- the way the site scrolls, if it can remain usable/natural on mobile
- the four-section simplicity
- synthwave aesthetic
- recognizable relationship to the desktop design
- section landmarks **only if they can be retained in a rational, clean way**
- clear content hierarchy and easy touch interaction

### Starting mobile direction

Evaluate section-by-section rather than globally shrinking desktop:

#### Home

- preserve major identity and interactive audio concept
- reduce decorative musical-note density/complexity if necessary
- simplify/reposition sun if needed
- keep touch target understandable

#### Portfolio

- likely straighten/stack cards vertically
- do not depend on mouse hover
- preserve artwork-forward players
- preserve an understandable active/touch state if useful
- clef may be reduced, faded, repositioned, or removed if it competes with content

#### Blog

- likely use straightforward single-column cards
- preserve card readability and Jekyll behavior
- computer landmark may be reduced/faded/repositioned or removed if necessary

#### Contact

- keep extremely simple
- envelope may be reduced/faded/repositioned or removed if necessary

### Mobile testing

Start local Jekyll so another LAN device can reach it:

```powershell
bundle exec jekyll serve --livereload --incremental --host 0.0.0.0
```

Use `ipconfig` to find the development PC's local IPv4 address, then open:

`http://<PC-IP>:4000`

on a phone connected to the same network.

## 14. Final Repository Cleanup - AFTER MOBILE

After mobile is deliberately completed and visually frozen, perform a full repository audit before calling Nate Audio a clean final build.

The cleanup goal is **not** to rewrite working design for architectural purity.

Review and classify findings as:

### KEEP

Working architecture, visual behaviors, section-specific styling, comments, and intentional art-direction values.

### FIX

Actual bugs, accessibility problems, broken links, incorrect state handling, invalid markup/CSS/JS, or responsive regressions.

### CLEAN

Dead files, obsolete prototypes, unused CSS/JS, stale assets, duplicate code left from experimentation, outdated comments, misleading documentation, and temporary development artifacts.

### COMPLETE

Anything unfinished that a final repository should reasonably include, such as useful metadata, accessibility polish, or documentation that reflects the real project.

### Final cleanup checklist

At minimum review:

- repository file inventory
- `.gitignore`
- generated/temp/prototype files that should not be tracked
- CSS duplication and unused rules
- JavaScript ownership/responsibilities
- obsolete landmark/grid experiments
- unused assets
- HTML validity/semantics
- keyboard focus states
- screen-reader labels
- color contrast
- reduced-motion behavior
- audio playback-state reliability
- touch/mobile interactions
- navigation behavior
- SoundCloud links/embeds
- Blog links and Jekyll post behavior
- Contact email link
- repository README accuracy
- this PROJECT_STATE file
- site metadata / social metadata where appropriate
- clean local Jekyll build
- final desktop regression test
- final mobile regression test on a real phone
- final Git commit / OneDrive checkpoint / GitHub push / live verification

Do not delete or consolidate files merely because they look unusual. Establish whether each file/rule is actually unused before removal.

## 15. Known-Good Functional Behavior

Preserve unless intentionally changing:

### Navigation / scrolling

- fixed navigation displays
- Home, Portfolio, Blog, and Contact links reach the proper section
- full-page section scrolling experience remains part of the site's identity

### Home audio / visualizer

- musical-note control starts/stops audio
- canvas/visualizer reacts to music
- Hero/title/navigation effects respond during playback
- visualizer returns toward idle behavior afterward

### Portfolio

- all three SoundCloud players render
- tracks remain playable/accessibile
- card overlap does not prevent intended interaction
- selected/hovered card can visually come forward

### Blog

- Homepage recent-post preview populates from Jekyll posts
- `View all posts` opens the Blog index
- Blog index lists posts
- individual posts render through Jekyll

### Contact

- Contact content displays
- email address remains a working mail link

## 16. Regression Rule

If working behavior changes unexpectedly:

1. Stop.
2. Identify the specific change that caused the regression.
3. Fix or revert it.
4. Confirm known-good behavior has returned.
5. Only then continue.

Do not stack additional changes on top of unexplained breakage.

## 17. Working Agreement for Future Copilot Sessions

- Treat the user's explicit statement of the current local state as authoritative.
- Prefer current attached local files over guessed/stale copies.
- Otherwise inspect the synchronized OneDrive project checkpoint before editing.
- Ignore Microsoft Copilot Chat Files for baseline reconstruction.
- Preserve approved desktop behavior unless the requested task requires changing it.
- Make focused edits.
- Do not silently change unrelated layout, dimensions, interactions, or design choices.
- Prefer complete replacement files when safer than patch instructions.
- If intentionally teaching a small manual edit, explicitly give the filename, exact existing text/property, exact replacement, and what the change does.
- Use beginner-friendly explanations; the user is increasingly comfortable reasoning about project structure but does not claim independent coding fluency.
- Hard-refresh before judging visual CSS/JS work.
- Create Git checkpoints at meaningful known-good states.

## 18. Current Restart Point

If returning to Nate Audio after another break:

1. Open `C:\Users\nwn27\Documents\Projects\nateaudio.github.io` in VS Code.
2. Run `git status`.
3. Treat the published desktop design as frozen/known-good.
4. If Copilot needs current source, run `.\sync-to-onedrive.ps1` and allow OneDrive cloud sync to complete.
5. Start Jekyll locally.
6. Use `Ctrl+F5` before evaluating visual state.
7. For ordinary maintenance, make only the requested content/link change and preserve the visual composition.
8. For continued project work, resume with the **mobile simplification pass**.
9. After mobile is frozen, perform the **full repository cleanup/audit** described above.

## Final Desktop Milestone

The user considers the current desktop site to feel personal, simple, cohesive, and visually complete. The desktop site is therefore the reference design that mobile and future maintenance should respect rather than automatically reinterpret.
