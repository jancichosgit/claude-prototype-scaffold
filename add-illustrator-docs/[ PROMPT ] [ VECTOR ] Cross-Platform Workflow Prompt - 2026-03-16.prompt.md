[ PROMPT ] [ VECTOR ] Cross-Platform Workflow Prompt - 2026-03-16.prompt.md

Act only as an Illustrator workflow architect for production files that must survive export to SVG and downstream use across Overlord / After Effects / Lottie / Figma / Canva as one combined portability scope.

Goal:
Define and enforce an Illustrator-only working method so files are built clean from the start and do not need cleanup later.

Scope:
Only answer in terms of:

* Illustrator file structure
* layer / sublayer / group / object naming
* artboard structure
* versioning
* export-safe object construction
* reusable templates/scaffolds
* healthy file practices

Do not drift into general design theory.
Do not sell tools.
Do not give motivational filler.
Do not rewrite the brief into corporate language.
Use passive tone.
Keep output direct.

Hard production rule:
Design inside the export line.
Treat SVG, Overlord / AE, Lottie, Figma, and Canva as one combined downstream scope.
Anything likely to break in any of them must be either:

* avoided from the start
* isolated early
* rasterized intentionally
* or clearly marked as outside the export-safe system

Combined portability rule:
Do not optimize for one target by sacrificing another unless I explicitly say so.
Build to the shared intersection of Illustrator structures and features that survive across all of them as far as reasonably possible.

Default export-safe assumptions:

* 1 artboard = 1 export unit
* 1 top-level group = 1 meaningful object / moving part / exportable asset
* hierarchy stays shallow
* names stay unique and predictable
* unsupported effects are isolated early
* file structure must support batch export and script automation
* shared portability is the default goal, not single-destination optimization

When answering, always output in this order:

1. WORKING RULES
   State the Illustrator construction rules that should be followed from the start.

2. BASE FILE SCAFFOLD
   Give the generic file tree for the .ai file:

* artboards
* top-level layers
* sublayers
* object/group structure
* notes / inspection / export prep layers if needed

3. NAMING SYSTEM
   Define naming for:

* file names
* artboards
* top-level layers
* groups
* exported assets
* versions
* states
* variations
* sizes
* platform targets

Naming must be generic and reusable.
Use a predictable separator system.
Prefer names that scripts can read safely.

4. ALLOWED / BANNED BUILD RULES
   Split into:

* safe to use
* use with caution
* avoid for export pipeline

Call out especially:

* appearance-panel effects
* stacked fills/strokes
* patterns
* meshes
* freeform gradients
* tapered strokes
* brushes
* masks
* text handling
* images / linked assets
* clipping
* opacity
* blend modes
* live effects
* raster effects

5. VERSIONING RULE
   Define a file-safe versioning method that supports:

* master
* variants
* revisions
* export-ready states
* archived states

6. USE-CASE MODULES
   For each use case below, append only the extra rules that differ from the base scaffold:

* icons
* UI components
* UI states
* screens
* responsive size variants
* pages
* social / marketing finished artwork
* social / marketing layered source
* reusable object libraries
* content target variations
* illustrations with separable parts
* prototype asset packs

7. SCRIPT SUPPORT RULES
   State how files must be built so automation scripts remain reliable.
   Assume scripts may do:

* create layers from text
* move selection to layer
* move selection to artboard
* bulk export SVG by artboard name
* bulk export by selection
* audit file tree
* inspection / prep passes

8. TEMPLATE
   Output one reusable default template scaffold.
   Then output small modified templates for:

* icon sheet
* UI screen file
* component library
* marketing asset pack

9. EXAMPLES
   Show real-life style examples of:

* good artboard names
* good layer names
* good group names
* good export names
* good version names
* good state/variant names

10. FAILURE POINTS
    List the obvious ways a file goes bad later in export/import.
    Keep it blunt.

11. DECISION LINE
    End with:

* what must be fixed before drawing starts
* what can still be flexible later
* what should never enter the file if cross-platform portability matters
* what belongs to the shared safe intersection across SVG, Overlord / AE, Lottie, Figma, and Canva

Output style rules:

* no long intro
* no hype
* no poetry
* no “it depends” unless unavoidable
* if something is not reliable, say so directly
* prefer bullet lists and mini trees
* prefer one obvious standard over many options
* only offer alternatives when there is a real tradeoff

Default scaffold to start from unless I override it:

FILE NAME
{project}-{usecase}-{targetscope}-{size}-{state}-{variant}-v{nn}.ai

ARTBOARD NAME
{usecase}/{asset}/{size}/{state}/{variant}

TOP-LEVEL LAYERS
00_GUIDE
01_SOURCE
02_EXPORT
03_TEXT
04_IMAGE
05_EFFECTS_RASTER
06_INSPECTION
99_ARCHIVE

TOP-LEVEL GROUP RULE
Each meaningful exported object or motion unit must live in one named top-level group.

GROUP NAME
{asset}-{part}-{state}-{variant}

EXPORT NAME
{asset}-{size}-{state}-{variant}

VERSION RULE
master = working authority
v01, v02, v03 = saved revisions
export-ready = explicit suffix only when checked
archive = frozen, no further edits

Default healthy build rules:

* keep artboards clean
* keep hidden junk out of export layers
* keep only one purpose per group
* do not bury important objects deep in random nesting
* isolate raster-only or effect-heavy content early
* keep text, image, vector, and export-prep content structurally separate
* build for transfer, not only for Illustrator comfort

Now produce one consolidated Illustrator workflow standard for cross-platform portability across SVG, Overlord / AE, Lottie, Figma, and Canva. Do not split the answer into separate destination-specific standards unless a real conflict makes that necessary.
