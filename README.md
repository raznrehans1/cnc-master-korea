# CNC MASTER
A free, static workshop toolkit for CNC operators. No API key, backend, subscription or build dependency is required.

## Phase 1
- Milling, turning, drilling, tapping, cutting-time and unit-conversion calculators
- Input validation and optional machine RPM limit warning (not an operating recommendation)
- General educational G/M-code reference separated by milling and turning context
- Machine/control labels and job, alarm and maintenance notes
- English, Korean and Nepali interface; code explanations are currently English
- Local-only notes using the existing `cncmaster-notes` storage key; JSON export
- Installable static web app with offline assets after the first successful online load

The existing `CNC-Master.html` page remains available. No saved records are migrated to another origin. Old browser storage is not overwritten on parse failure.

## Run and test
```sh
node --check app.mjs
node --check sw.js
node test.mjs
python -m http.server 8000
```
Use an HTTPS host (or localhost) for service worker registration. GitHub Pages can serve the project root without a build.

## References and limitations
Calculators return mathematical estimates from entered values. They do not generate executable machine code, recommend speeds/feeds, or diagnose faults. Confirm approved machine/tool limits, procedures, control generation, G-code system and machine-builder manual. Cutting time excludes non-cutting movement and machine delays.

- [Sandvik Coromant metric milling formulas](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-definitions-for-milling-metric-enu.pdf)
- [FANUC MyPortal](https://www.fanucamerica.com/support/myportal) for exact manuals and support.
- [FANUC CNC Technical Support](https://www.fanucamerica.com/support/cnc/technical-support)

Future phases: verified model-specific code/alarms, offline manual bookmarks, additional tools, and native Android/iOS packages.
