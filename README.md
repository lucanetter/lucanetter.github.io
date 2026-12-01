# LUCA / LAB OS

A mechanical engineering portfolio presented as a late-1990s desktop OS. The desktop boots to original pixel icons, a Start menu, a taskbar, and a blueprint derived from the Pivot Arm STL. Every project has a desktop shortcut. **CAD Studio** opens all 12 original SolidWorks exports.

## Local preview

```sh
npm ci
npm run typecheck
npm run build
npm run preview
```

Open http://localhost:4173. For live editing, run `npm run dev` and open http://localhost:5173.

Vite builds to `dist/` for the existing GitHub Pages workflow. Project and model links use hashes, such as `/#/projects/cad-grader/case-study` and `/#/cad/pivot-arm`. The standalone Pages 404 document redirects legacy project, model, contact, and résumé paths.

## Workspace and geometry

Click a desktop icon or choose an application from **Start**. Drag a title bar to move a window, drag an edge to resize, or double-click a title bar to maximize or restore. With a title bar focused, use the arrow keys to move and Shift with the arrow keys to resize. Click an active task button to minimize it, or click its task button again to restore it. Right-click the desktop, a shortcut, or a task button for its context menu.

Quick Launch includes **Show desktop**, CAD Studio, and the résumé PDF. **Reset workspace** in Start closes the windows and returns to the desktop. On a phone, the same taskbar opens one full-width window at a time.

CAD Studio groups the original STL exports by project or exercise. Select a model to rotate it, view its tessellation in wireframe, switch camera views, or download the original export. Drag or use arrow keys to rotate and pinch or use `+` and `-` to zoom. A render of the selected STL remains available without WebGL. To add an export, place the STL in `public/models/`, its isometric WebP render in `public/images/cad/`, and register both in `cadFiles` in `src/content.ts`.

The procedural bracket has bevels, through-holes, and gussets. Drag or use the arrow keys when the viewport is focused to rotate it. Pinch or use `+` and `-` to zoom. **Inspect geometry** cycles through three sample regions. Colors show a normalized synthetic displacement field from 0 to 1. The browser demo uses Three.js and illustrative geometry independent of the SolidWorks checker. The same views and inspection notes are available without WebGL.

Type `help` in the terminal to see its commands. Use the up and down arrows to recall commands.

## Content and missing assets

Edit [src/content.ts](src/content.ts) for project copy, evidence, contact information, and asset paths. The résumé actions use the PDF already in the repository. The research copy uses the brief and the checker and comparison prototype documentation. WeightLess and HDR use the scope in the brief. Baja and earlier work use the repository’s résumé and project assets.

| Asset to supply | Where to put it |
| --- | --- |
| Updated résumé with research, WeightLess, and HDR scope and dates | Replace `public/resume.pdf` |
| Original visual mockup | Attach it for visual comparison |
| Research screenshot or approved model pair | Add `public/images/cad-grader-results.webp` and set the research project’s `image` for the case study, or place approved model data in `public/models/` for viewer integration |
| WeightLess enclosure and assembled PCB photo | Add `public/images/weightless-prototype.webp` and set the project’s `image` |
| Approved HDR drawing or equipment-layout image | Add `public/images/hdr-systems.webp` and set the project’s `image` |
| Baja chassis CAD export, photo, or annotated drawing | Add `public/images/baja-chassis.webp` and set the project’s `image` |

Runtime dependency notices are in [public/third-party-notices.txt](public/third-party-notices.txt).
