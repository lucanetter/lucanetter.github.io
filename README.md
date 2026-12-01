# LUCA / LAB OS

A mechanical engineering portfolio presented as a late-1990s desktop OS. The desktop boots to original pixel icons, a Start menu, a taskbar, and a blueprint derived from the Pivot Arm STL. The desktop shortcuts highlight published research and résumé experience. **CAD Studio** opens all 12 original SolidWorks exports.

## Local preview

```sh
npm ci
npm run typecheck
npm run build
npm run preview
```

Open http://localhost:4173. For live editing, run `npm run dev` and open http://localhost:5173.

Vite builds to `dist/` for the existing GitHub Pages workflow. Project and model links use hashes, such as `/#/projects/cad-grader/case-study`, `/#/archive/swvcs`, and `/#/cad/pivot-arm`. The standalone Pages 404 document redirects direct paths for the desktop applications and résumé.

## Workspace and geometry

Click a desktop icon or choose an application from **Start**. Drag a title bar to move a window, drag an edge to resize, or double-click a title bar to maximize or restore. With a title bar focused, use the arrow keys to move and Shift with the arrow keys to resize. Click an active task button to minimize it, or click its task button again to restore it. Right-click the desktop, a shortcut, or a task button for its context menu.

Quick Launch includes **Show desktop**, CAD Studio, and the résumé PDF. **Reset workspace** in Start closes the windows and returns to the desktop. On a phone, the same taskbar opens one full-width window at a time.

CAD Studio groups the original STL exports by project or exercise. Select a model to rotate it, view its tessellation in wireframe, switch camera views, or download the original export. Drag or use arrow keys to rotate and pinch or use `+` and `-` to zoom. A render of the selected STL remains available without WebGL. To add an export, place the STL in `public/models/`, its isometric WebP render in `public/images/cad/`, and register both in `cadFiles` in `src/content.ts`.

**Published Research** opens the paper beside its research brief. The page controls display renders of the original PDF in `public/images/research/`. **Open PDF** opens the original file for text search, selection, and download.

**Clubs** opens résumé extracurriculars. **Coding Archive** opens selected software projects with case studies and source links where available.

Type `help` in the terminal to see its commands. Use the up and down arrows to recall commands.

## Content and missing assets

Edit [src/content.ts](src/content.ts) for project copy, experience, contact information, and asset paths. The résumé actions use `public/resume.pdf`. **Published Research** links to the supplied ASEE conference paper at `public/files/luca-netter-asee-research-paper.pdf` and summarizes the paper’s retrospective evaluation. The HDR and Limerock descriptions use the supplied résumé. Weightless uses the current product documentation and public sample list. [Weightless methodology](https://joinweightless.com/methodology)

| Asset to supply | Where to put it |
| --- | --- |
| Original visual mockup | Attach it for visual comparison |
| Approved HDR drawing or equipment-layout image | Add `public/images/hdr-systems.webp` and set the project’s `image` |

Runtime dependency notices are in [public/third-party-notices.txt](public/third-party-notices.txt).
