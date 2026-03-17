/**
 * Export by Selection
 * Each selected item/group → separate SVG file.
 * Uses item name if available, otherwise auto-numbers.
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

var NAME_PREFIX     = "asset";   // fallback prefix when item has no name
var START_NUMBER    = 1;
var ZERO_PAD        = 3;         // "001", "002", …
var USE_ITEM_NAME   = true;      // true = prefer item.name when non-empty
var PADDING         = 0;         // points of padding around item in the exported artboard
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    if (!doc.saved) { alert("Save the document first."); return; }

    var sel = doc.selection;
    if (!sel || sel.length === 0) { alert("Nothing selected."); return; }

    // --- helpers ---
    function zeroPad(num, digits) {
        var s = String(num);
        while (s.length < digits) s = "0" + s;
        return s;
    }
    function sanitize(str) {
        return str.replace(/[\/\\:*?"<>|]/g, "_");
    }
    function buildOpts() {
        var o = new ExportOptionsSVG();
        o.cssProperties       = CSS_MODE;
        o.fontType            = FONT_MODE;
        o.coordinatePrecision = COORD_PRECISION;
        o.embedRasterImages   = EMBED_IMAGES;
        o.compressed          = COMPRESSED;
        o.documentEncoding    = ENCODING;
        o.DTD                 = SVGDTDVersion.SVG1_1;
        return o;
    }

    var outFolder = doc.path;
    var ext = COMPRESSED ? ".svgz" : ".svg";
    var colorSpace = doc.documentColorSpace;
    var exported = 0;

    for (var i = 0; i < sel.length; i++) {
        var item = sel[i];

        // determine filename
        var name;
        if (USE_ITEM_NAME && item.name && item.name !== "") {
            name = sanitize(item.name);
        } else {
            name = NAME_PREFIX + "_" + zeroPad(START_NUMBER + i, ZERO_PAD);
        }

        // create temp document matching source color space
        var tempDoc = app.documents.add(colorSpace);

        // duplicate item into temp doc
        var dup = item.duplicate(tempDoc.layers[0], ElementPlacement.PLACEATEND);

        // fit artboard to item bounds + padding
        var gb = dup.geometricBounds; // [left, top, right, bottom]
        var pad = PADDING;
        tempDoc.artboards[0].artboardRect = [
            gb[0] - pad,   // left
            gb[1] + pad,   // top  (Y up)
            gb[2] + pad,   // right
            gb[3] - pad    // bottom
        ];

        // export
        var outFile = new File(outFolder + "/" + name + ext);
        tempDoc.exportFile(outFile, ExportType.SVG, buildOpts());

        // close temp without saving
        tempDoc.close(SaveOptions.DONOTSAVECHANGES);
        exported++;
    }

    alert("Exported " + exported + " item" + (exported !== 1 ? "s" : "") + ".");
})();
