/**
 * Quick Save Selection
 * Export ONE selected item/group → prompt for name → save as SVG → reopen in new tab.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var CSS_MODE        = SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES;
var FONT_MODE       = SVGFontType.OUTLINEFONT;
var COORD_PRECISION = 3;
var EMBED_IMAGES    = true;
var COMPRESSED      = false;
var ENCODING        = SVGDocumentEncoding.UTF8;

var DEFAULT_NAME    = "untitled"; // pre-filled in the name prompt
var PADDING         = 0;          // points around item in exported artboard
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    if (!doc.saved) { alert("Save the document first."); return; }

    var sel = doc.selection;
    if (!sel || sel.length === 0) { alert("Nothing selected."); return; }
    if (sel.length > 1) { alert("Select exactly 1 item or group."); return; }

    // --- helpers ---
    function sanitize(str) {
        return str.replace(/[\/\\:*?"<>|]/g, "_");
    }

    // prompt for name
    var input = prompt("Name for export:", DEFAULT_NAME);
    if (input === null) return; // cancelled
    var name = sanitize(input);
    if (name === "") name = DEFAULT_NAME;

    var outFolder = doc.path;
    var ext = COMPRESSED ? ".svgz" : ".svg";
    var colorSpace = doc.documentColorSpace;
    var item = sel[0];

    // create temp doc
    var tempDoc = app.documents.add(colorSpace);
    var dup = item.duplicate(tempDoc.layers[0], ElementPlacement.PLACEATEND);

    // fit artboard
    var gb = dup.geometricBounds;
    var pad = PADDING;
    tempDoc.artboards[0].artboardRect = [
        gb[0] - pad,
        gb[1] + pad,
        gb[2] + pad,
        gb[3] - pad
    ];

    // export
    var outPath = outFolder + "/" + name + ext;
    var outFile = new File(outPath);

    var opts = new ExportOptionsSVG();
    opts.cssProperties       = CSS_MODE;
    opts.fontType            = FONT_MODE;
    opts.coordinatePrecision = COORD_PRECISION;
    opts.embedRasterImages   = EMBED_IMAGES;
    opts.compressed          = COMPRESSED;
    opts.documentEncoding    = ENCODING;
    opts.DTD                 = SVGDTDVersion.SVG1_1;

    tempDoc.exportFile(outFile, ExportType.SVG, opts);
    tempDoc.close(SaveOptions.DONOTSAVECHANGES);

    // reopen the SVG in a new Illustrator tab
    app.open(new File(outPath));

    alert("Saved and opened: " + name + ext);
})();
