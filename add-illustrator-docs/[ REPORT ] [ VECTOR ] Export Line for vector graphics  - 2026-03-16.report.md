# [ REPORT ] [ VECTOR ] SVG Export Line - 2026-03-16.report.md
DATE: 2026-03-16

---

## The export line you can't cross without breakage

If your end targets are Figma, Canva, and/or Lottie (AE → Bodymovin), you need to treat Illustrator as a source editor and limit your artwork to what those targets can reliably reconstruct.

Illustrator itself tells you where SVG starts to degrade into raster or "Illustrator-only" data:

* Gradient meshes rasterize when saving SVG. Illustrator explicitly says: "When you save artwork in an SVG format, mesh objects are rasterized."
* Effect stacking can force raster output. If an object has SVG effects and other effects follow them in the Appearance panel, Illustrator warns "the SVG output will consist of a raster object."
* Save As SVG is single-artboard in practice. Illustrator: "If your document contains multiple artboards and you save to SVG, the active artboard is preserved… You cannot save individual artboards as separate SVG files."

That's Illustrator's side of the line.

Now the target-side "hard drops" you must plan around:

* Figma will drop SVG markers and patterns on import (copy/paste as SVG workflow). Figma's own help: "SVG marker and pattern elements will not be included in the import."
* Lottie/Bodymovin supports only a subset of After Effects features. The Bodymovin product page is explicit: it "supports a subset of After Effects features" and lists what's supported/unsupported.
* Overlord (Ai → Ae) will skip Illustrator constructs that Ae shape layers can't represent. Battle Axe documents unsupported Illustrator elements (examples: freeform gradients, gradient meshes, patterns, tapered strokes) and states they'll be skipped during transfer.

So the negative space defines the "export line":

**If you use gradient mesh, freeform gradients, patterns, tapered/variable-width strokes, markers/arrowheads-as-markers, or stacked/rasterizing effects, you are already past the line for at least one of your targets.**

---

## The SVG preset that survives Figma + Canva most often

### Illustrator SVG options that matter (and what they actually mean)

Illustrator's "Save in SVG format" section spells out the important export controls and their consequences:

* **SVG Profile**: SVG 1.1 is the "full version" and profiles like SVG Tiny remove major features (gradients, transparency, clipping, masks, patterns, etc.).
* **Font Type**:
   * Adobe CEF: "may not be supported by other SVG viewers."
   * SVG: "supported by all SVG viewers."
   * Convert to Outlines: "preserve the visual appearance… in all SVG viewers."
* **Preserve Illustrator Editing Capabilities** embeds AI data inside the SVG, making files larger and—critically—Illustrator will read the AI portion, not your edited SVG text, if you reopen it.
* **CSS Properties** controls whether style is emitted as presentation attributes, style attributes, entities, or style elements, and Illustrator describes tradeoffs (flexibility/readability/render speed).

### Recommended "portable SVG" preset

For Figma + Canva uploads (icons/illustrations), prioritize "simple SVG that most importers can parse" over clever SVG features.

Use:

* **Profile / DTD**: SVG 1.1, not Tiny/Basic. (Tiny drops too many features.)
* **Font**: Convert to outlines unless you intentionally need editable text in the destination tool. Outlines are the only mode Illustrator calls out as preserving visual appearance across viewers.
* **CSS Properties**: Presentation Attributes when you want maximum compatibility and simpler parsing. Illustrator states Presentation Attributes applies properties at the highest point in the hierarchy and is the default method in the SVG Options dialog.
* **Decimal places**: 3 (Illustrator's default coordinate precision is 3 in scripting; raise only if you genuinely need it).
* **Encoding**: UTF‑8 (safe for non-ASCII names/text). Illustrator supports UTF encodings broadly for XML processors.
* **Don't embed Illustrator editing capabilities** for "shipping SVG". Only turn it on for "roundtrip back into Illustrator" files.

### The scripting equivalents you'll hardcode

Illustrator scripting exposes these directly via `ExportOptionsSVG` for `Document.exportFile()`:

* **Artboards**:
   * `saveMultipleArtboards` (bool) and `artboardRange` (string)
* **SVG profile**:
   * `DTD` with `SVGDTDVersion.SVG1_1`
* **Styling emission**:
   * `cssProperties` with `SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES`
* **Fonts**:
   * `fontType` with `SVGFontType.OUTLINEFONT`
   * optional: `fontSubsetting` if you aren't outlining
* **Precision**:
   * `coordinatePrecision` (1–7)
* **Encoding**:
   * `documentEncoding` with `UTF8`
* **Preserve editability**:
   * `preserveEditability`
* **Multi-artboard export**:
   * `saveMultipleArtboards` + `artboardRange`

**Important nuance**: Save As SVG can't write separate files per artboard, but export scripting can by looping artboards and exporting per artboard (or using `saveMultipleArtboards`/`artboardRange`). Illustrator's own "Save As SVG" limitation is specifically about saving, not exporting.

---

## Figma-import realities you must design around

### Illustrator → Figma copy/paste has a current landmine

Figma documents a specific Adobe change: starting with Illustrator 29.7.1, SVG code is no longer included by default when copying vectors, causing paste into Figma to become static images—unless you enable **Include SVG Code**.

Adobe corroborates the setting and where it lives: on Windows, enable it via Edit → Preferences → Clipboard Handling → Include SVG Code (macOS defaults it on).

This is a "healthy files from the start" setting: if you routinely shuttle vectors into Figma, make this preference part of your machine setup.

### What Figma will and won't keep when SVG comes in

Figma explicitly states: when an SVG is imported, it's converted into an editable vector layer (not treated as an image).

But you must avoid certain SVG constructs:

* **Markers and patterns** are dropped on import in Figma's cross-tool SVG workflow. Practical translation for Illustrator users: avoid pattern fills and "SVG marker"-style arrowheads if you need faithful import; expand/outline them into regular paths instead.

Also note a geometry constraint that bites SVG interchange:

* "The SVG format only supports center strokes… inside/outside stroke will be simplified" when exporting to SVG. Even if this statement is made in Figma's export docs, it reflects the reality that many SVG workflows collapse stroke alignment into center strokes, which will change structure and sometimes editability across tools.

---

## Lottie pipeline: Illustrator → After Effects via Overlord → Bodymovin

Your "export line" is stricter for Lottie than for static SVG, because you're going through After Effects shape layers and then Bodymovin.

### Overlord is the right reference point for "what survives Ai → Ae"

Battle Axe describes Overlord's promise (and limits) very directly:

* Overlord transfers Illustrator layers to After Effects and preserves gradients, live text and shape names.
* Overlord's Illustrator workflow has a "Split layers" modifier: it creates new AE layers for each top-level shape or group, but nested shapes inside a group get combined, so you must ungroup if you want separate layers.
* Overlord documents unsupported Illustrator elements that are skipped because Ae shape layers can't represent them (examples given: freeform gradients, gradient meshes, patterns, tapered strokes).

That list is basically your "don't draw this if it's meant to be Lottie" rulebook.

Overlord also calls out a real-world gotcha: color shifts can happen when converting to shape layers due to Illustrator vs After Effects color profiles; even if hex values match, profiles can make colors look different. So: set up a consistent RGB profile early (and bake it into templates), or you'll be "fixing" colors later.

### Bodymovin support limits define what you can animate

Bodymovin's own supported-features list is the fastest truth source:

* It exports animations as JSON and can render in browser via SVG/canvas/html, but "supports a subset of After Effects features."
* **Supported shape features** include paths/ellipses/stars/rectangles, fills/strokes/gradient fills/gradient strokes, dashes, trim paths (partial), rounded corners, and transforms (position/anchor/rotate/scale/opacity/skew).
* **Text** has constraints: fonts can be exported as shapes or as text if you load the font on the browser, and not all text decorations are supported (small caps, vertical scale).
* **Masks and mattes** support is conditional (example: luma/alpha masks are supported with the SVG renderer).

Airbnb's Lottie supported-features matrix shows additional hard constraints that should influence how you build animation rigs:

* Expressions are not supported.
* Several mask modes beyond basic add/subtract are not supported across renderers/platforms.
* Text-on-path is explicitly marked unsupported.

### Pro tactic: use Bodymovin Reports

The lottie-web wiki documents a killer feature: Bodymovin includes a Reports option that generates a report of features not supported by the extension.

This is the most effective "don't get screwed later" practice for Lottie work: run Reports early and often, while changes are still cheap.

---

## Canva reality check for SVG and Lottie usage

* Canva supports importing Lottie files by drag-and-drop into the Canva editor.
* Canva supports importing Illustrator files for editing (drag/drop; only PSD and .ai file types are supported).
* Canva's brand/logo upload supports SVG alongside JPG/PNG.

**What you should infer**:

If you want SVGs to behave like editable elements in Canva, export icons and simple illustrations as SVG, not complex appearance-stack artwork that depends on patterns/meshes/effects. For motion in Canva, Lottie is the proper vehicle, not "SVG with clever animation."

---

## Scaffolds and practices for healthy files from day one

### Treat artboards as "export units" and name them like filenames

For bulk export, your cleanest structure is: one asset per artboard, name artboards exactly as you want files named, and let the script export per artboard.

Scripting supports precisely what you need:

* Artboards have a unique `name` and an `artboardRect` (bounds).
* `ExportOptionsSVG` supports multi-artboard export via `saveMultipleArtboards` and `artboardRange`.

This avoids Illustrator "Save As SVG" limitations (active artboard only) by using export logic instead.

### Make "portability mode" a design constraint, not a cleanup step

Build a template file with these constraints baked in:

* No gradient meshes / no freeform gradients if the asset is destined for SVG portability or Overlord/Lottie.
* No patterns (portable SVG and Overlord/Lottie pipelines will punish you; Figma explicitly drops SVG patterns on import).
* Prefer plain fills/strokes and (if needed) linear/radial gradients that are known-good in the motion pipeline.
* Keep layer/group structure intentional: if "one moving part = one AE layer", then don't bury parts inside groups that will be merged by Overlord's splitting behavior.

### Decide once: text strategy per target

* **Convert to outlines** preserves appearance across SVG viewers.
* **Adobe CEF** may not be supported by other viewers.
* For Lottie/web text, Bodymovin can export fonts as text only if you load fonts in the browser; otherwise treat text as shapes.
* For Figma copy/paste workflows, you must ensure Illustrator includes SVG code in clipboard or you get raster images.

**Operationally**: icons = no live text (outline it), templates/content systems = keep text in the destination tool (Canva/Figma) where fonts are managed there.

### Make "navigation + cleanup scripts" mirror the structure

Your scripts become far more reliable if you follow the same structure Overlord and Lottie-production workflows expect:

* Fewer, top-level layers; shallow hierarchy; predictable names.
* Overlord explicitly relies on top-level shapes/groups when splitting.

Once you adopt that scaffold, bulk export by artboard name and layer management scripts operate on a clean graph instead of spaghetti.

**That's the whole game: design inside the export line, and your automation becomes boring—in the best way.**
