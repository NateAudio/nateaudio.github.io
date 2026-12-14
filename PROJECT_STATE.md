# Nate Audio - Project State

## Status

**Project:** Nate Audio  
**Repository:** nateaudio.github.io  
**Platform:** GitHub Pages / Jekyll  
**Current phase:** Desktop visual modernization substantially complete; remaining section landmarks and mobile simplification are next.  
**Development status:** Current desktop Home and Portfolio designs are published and considered known-good checkpoints. Blog and Contact already function and should receive only restrained landmark additions before a dedicated mobile cleanup pass.

## 1. Project Purpose

Nate Audio is a personal music portfolio and blog for music and sound-design work, particularly work relevant to games, interactive media, podcasts, streams, and independent creative projects.

The site should remain:

- lightweight
- personal
- visually distinctive
- understandable
- reliable
- maintainable
- easy to update

The project deliberately favors a custom synthwave/retro identity over a generic portfolio template.

## 2. Development Philosophy

Treat the existing website as a working project, not a failed prototype.

Guiding rule:

**Preserve working behavior first. Improve implementation second. Redesign creatively only when intentional.**

The desired standard remains:

**Clean + understandable + maintainable + accessible + reliable + expressive.**

The recent Home and Portfolio redesigns confirm that unusual visual ideas are welcome when they strengthen the identity of Nate Audio, but successful states should be frozen rather than endlessly polished.

## 3. Source of Truth and Development Workflow

The authoritative development copy is the local Git repository:

`C:\Users\nwn27\Documents\Projects\nateaudio.github.io`

Git provides local version history. GitHub is the remote repository and publishing source for the live GitHub Pages website.

A separate OneDrive copy is used only as a Copilot review checkpoint:

`C:\Users\nwn27\OneDrive\Projects\nateaudio.github.io`

The OneDrive copy is **not** a second development repository and should not be edited independently.

Normal flow:

`Local working repository -> Git history -> OneDrive review checkpoint`

When publishing:

`Local Git repository -> GitHub -> GitHub Pages`

### Important Copilot baseline rule

When reviewing Nate Audio through Microsoft 365, use the synchronized `OneDrive\Projects\nateaudio.github.io` project checkpoint. **Ignore the Microsoft Copilot Chat Files folder when establishing the Nate Audio project baseline.** It may contain old generated copies and can create false version conflicts.

When the user directly attaches current local project files, those files take precedence for the active iteration.

## 4. OneDrive Checkpoint Workflow

The repository contains:

`sync-to-onedrive.ps1`

Run it from the repository root with:

```powershell
.\sync-to-onedrive.ps1
```

The script mirrors the local source tree to:

`C:\Users\nwn27\OneDrive\Projects\nateaudio.github.io`

It excludes generated or unnecessary development directories including `.git`, `_site`, `vendor`, and `node_modules`.

A successful Robocopy run proves the local OneDrive checkpoint was updated. The OneDrive desktop application then uploads that checkpoint to the OneDrive cloud, so the OneDrive application must be running for cloud review.

## 5. Git and Publishing Workflow

Before a new piece of work:

```powershell
git status
```

For a known-good checkpoint:

```powershell
git add .
git status
git commit -m "Describe the checkpoint"
git status
.\sync-to-onedrive.ps1
git push
```

Then verify the live site at:

`https://nateaudio.github.io/`

Use `Ctrl+F5` after meaningful CSS/JavaScript visual changes and when validating the live site. LiveReload/browser caching can otherwise show stale assets and make the apparent visual state differ from the actual source files.

## 6. Current Architecture

Nate Audio remains a small custom Jekyll site hosted with GitHub Pages.

### `index.html`

Homepage structure including:

- navigation
- Home/Hero
- interactive visualizer
- Portfolio
- SoundCloud embeds
- recent Blog preview
- Contact
- audio element
- script/style includes

### `css/style.css`

Main site styling:

- design tokens and palette
- navigation
- Hero
- Blog and Contact presentation
- general responsive behavior
- shared components and animations

### `css/portfolio.css`

Portfolio-specific presentation. Keep Portfolio experimentation isolated here rather than casually rewriting the main stylesheet.

Current desktop Portfolio behavior includes the overlapping artwork-forward SoundCloud card cluster and its interaction states.

### `js/grid.js`

Global visual environment:

- fixed perspective grid
- shared horizon
- responsive redraw behavior

Do not move section landmarks into this file.

### `js/landmark.js`

Section-specific decorative/environmental artwork:

- Home segmented planet and local flare
- Portfolio neon treble clef
- future Blog computer/terminal landmark
- future Contact envelope/message landmark

### `js/main.js`

Home interactive/audio-reactive Canvas:

- musical-note idle constellation
- audio playback interaction
- staff/traveling-note animation
- audio analysis and reactive effects
- Hero/navigation response

### Blog architecture

`_posts/`, `blog/index.md`, and `_layouts/default.html` remain the Jekyll content system for posts and content pages.

## 7. Current Visual Identity

The site currently uses:

- midnight blue/black backgrounds
- cyan, violet, and magenta accents
- restrained glow
- a full-width synthwave perspective grid
- a shared horizon line
- section-specific environmental landmarks
- music-note motifs
- subtle interactive surprises rather than constant maximal animation

Each homepage section may have its own landmark, but the landmark should support the content rather than dominate it.

## 8. Known-Good Desktop Home State - FROZEN FOR NOW

Desktop Home is considered successful and should not be redesigned during Blog/Contact work.

Preserve:

- `NATE AUDIO` Hero hierarchy
- fixed synthwave grid and explicit horizon
- tuned horizon position
- dark segmented planet on the right
- planet stored in `landmark.js`, separate from `grid.js`
- planet seated visually at the horizon
- musical-note idle constellation restricted to the sky above the horizon
- notes visually functioning as the star field
- notes kept away from the planet region
- `...listen closely` prompt
- interactive musical-note trigger positioned just above/near the prompt
- existing audio-reactive visualizer behavior
- current dark restrained palette

Do not restart planet/horizon alignment work unless an actual regression is found.

## 9. Known-Good Desktop Portfolio State - FROZEN FOR NOW

Desktop Portfolio is considered successful and is published.

Preserve the concept:

- three featured SoundCloud works
- artwork-forward SoundCloud visual players
- players presented as overlapping dark synthwave "instant-photo" cards
- cards intentionally use different subtle rotations
- cards intentionally overlap as a loose cluster rather than a neat grid or staircase
- card titles/meta form the caption area beneath the artwork/player
- interacting with a card brings that card visually forward in the stack
- hover/focus gives the selected card a restrained cyan/blue highlight
- this bring-to-front interaction is considered a particularly successful and distinctive Portfolio feature
- large neon-outline treble-clef landmark on the right
- clef uses violet/cyan/magenta neon treatment and sits above the horizon
- substantial negative space remains around the cluster and landmark

Do not "clean up" the overlap into three ordinary equal cards. The loose stack and bring-to-front behavior are intentional.

## 10. Blog State

The current Blog presentation is fundamentally liked and should not be redesigned.

Next Blog task:

- preserve existing Blog cards/content behavior
- add a restrained retro-computer / terminal-style landmark
- allow the landmark to create identity for the section without interfering with reading or navigation

The automatic Jekyll recent-post preview, Blog index, and individual post rendering should remain intact.

## 11. Contact State

The current Contact section is fundamentally liked and should not be redesigned.

Next Contact task:

- preserve existing invitation text and mail link
- add a restrained envelope/message-style landmark
- keep the page simple and readable

## 12. Mobile State - NEEDS A DEDICATED SIMPLIFICATION PASS

The desktop design is intentionally theatrical and should not simply be shrunk onto a phone.

Testing on a real phone through the local Jekyll server showed that the current mobile presentation has become unnecessarily complicated.

Mobile should be treated as a deliberately simpler presentation of the same site.

Likely direction:

- preserve palette, typography, content, and identity
- simplify or reduce decorative landmarks
- reduce the number/complexity of Home idle notes as needed
- keep Home interaction understandable on touch
- straighten and vertically stack Portfolio cards rather than reproducing the desktop overlap
- do not depend on hover behavior on touch devices
- consider fading/removing the Portfolio clef if it competes with content
- keep Blog and Contact straightforward single-column experiences
- review whether scroll snap improves or harms mobile usability

Do not redesign mobile simultaneously with the remaining desktop Blog/Contact landmark work. Finish the simple desktop landmarks first, then perform one dedicated mobile pass.

## 13. Local Mobile Testing

To test the local Jekyll site on a phone on the same network, start Jekyll so it listens beyond localhost:

```powershell
bundle exec jekyll serve --livereload --incremental --host 0.0.0.0
```

Use `ipconfig` to find the development PC's local IPv4 address, then open the PC address with port 4000 on the phone, for example:

`http://192.168.x.x:4000`

If the phone cannot connect, confirm both devices are on the same trusted network and that Windows Firewall permits the connection.

## 14. Known-Good Functional Behavior

Preserve unless intentionally changing:

### Navigation

- fixed navigation displays
- Home, Portfolio, Blog, and Contact links reach their sections

### Home audio / visualizer

- musical-note control starts/stops audio
- canvas responds to music
- Hero/title/navigation effects react during playback
- visualizer returns toward idle behavior afterward

### Portfolio

- all three SoundCloud players render and remain usable
- overlapping-card interaction does not prevent playback

### Blog

- Homepage recent-post preview populates automatically from Jekyll posts
- Blog index lists posts
- individual posts render through Jekyll

### Contact

- email address displays and remains a working mail link

## 15. Technical / Maintenance Notes

- Keep local Git as the authoritative source.
- Prefer focused changes and test them before stacking additional edits.
- Complete replacement files are preferable when fragmented edits would be easy to misapply.
- Do not silently change unrelated layout, dimensions, behavior, or visual decisions while editing another feature.
- Establish the current baseline from the local repo or synchronized project checkpoint before editing long-running work.
- Use hard refreshes when validating visual CSS/JS changes.
- Preserve explanatory comments useful to a capable coding beginner.

Areas still worth eventual cleanup/review:

- mobile responsive behavior
- accessibility and focus behavior
- reduced-motion behavior
- CSS organization after the creative work stabilizes
- general metadata and maintainability

Avoid broad technical cleanup while visual sections are still intentionally being completed.

## 16. Immediate Roadmap

### Desktop

1. **Blog computer/terminal landmark**
   - preserve current Blog layout
   - add only the landmark treatment

2. **Contact envelope/message landmark**
   - preserve current Contact layout
   - add only the landmark treatment

### Mobile

3. **Dedicated mobile simplification pass**
   - Home
   - Portfolio
   - Blog
   - Contact
   - navigation / scroll behavior
   - test on actual phone

### Final cleanup

4. Regression/accessibility pass after the visual design has stabilized.

## 17. Regression Rule

If working behavior changes unexpectedly:

1. Stop.
2. Identify the specific change that caused the regression.
3. Fix or revert it.
4. Confirm known-good behavior has returned.
5. Only then continue.

Do not bury unexplained breakage under additional changes.

## 18. Working Agreement

During collaborative development:

- local Git repo is authoritative
- Git records meaningful checkpoints
- OneDrive project mirror provides Copilot review checkpoints
- GitHub provides remote history and live deployment
- ignore Microsoft Copilot Chat Files for Nate Audio baseline reconstruction
- explain commands and unfamiliar concepts in beginner-friendly language
- use complete replacement files when safer than patchwork edits
- treat explicit user-confirmed visual states as authoritative
- keep creative experiments proportional to the problem being solved

## Current restart point

If returning after another break:

1. Open `C:\Users\nwn27\Documents\Projects\nateaudio.github.io` in VS Code.
2. Run `git status`.
3. Start localhost with Jekyll.
4. Use `Ctrl+F5` to ensure browser assets are current.
5. If Copilot needs the source, run `.\sync-to-onedrive.ps1` and allow OneDrive to finish cloud sync.
6. Resume with the Blog retro-computer landmark, then Contact envelope landmark.
7. Leave desktop Home and Portfolio alone unless a regression is discovered.
