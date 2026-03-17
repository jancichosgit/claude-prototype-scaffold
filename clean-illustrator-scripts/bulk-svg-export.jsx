/**
 * Bulk SVG Export — No Dialogs
 * Exports the active document as SVG to the same folder the .ai file lives in.
 * No user interaction. Fire and forget.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var CSS_MODE        = SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES; // PRESENTATIONATTRIBUTES | STYLEATTRIBUTES | STYLEELEMENTS | ENTITIES
var FONT_MODE       = SVGFontType.OUTLINEFONT;                      // OUTLINEFONT | CEFFONT | SVGFONT
var COORD_PRECISION = 3;                                             // 1–7
var EMBED_IMAGES    = true;                                          // true = embed, false = link
var COMPRESSED      = false;                                         // true = .svgz
var ENCODING        = SVGDocumentEncoding.UTF8;                      // UTF8 | ASCII
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;

    // Derive output folder from the saved file location
    if (!doc.saved) { alert("Save the document first."); return; }
    var folder = doc.path;

    // Build SVG options
    var opts = new ExportOptionsSVG();
    opts.cssProperties       = CSS_MODE;
    opts.fontType            = FONT_MODE;
    opts.coordinatePrecision = COORD_PRECISION;
    opts.embedRasterImages   = EMBED_IMAGES;
    opts.compressed          = COMPRESSED;
    opts.documentEncoding    = ENCODING;
    opts.DTD                 = SVGDTDVersion.SVG1_1;

    // Build output path
    var baseName = doc.name.replace(/\.[^.]+$/, ""); // strip extension
    var ext = COMPRESSED ? ".svgz" : ".svg";
    var outFile = new File(folder + "/" + baseName + ext);

    doc.exportFile(outFile, ExportType.SVG, opts);

    alert("Done: " + outFile.fsName);
})();
