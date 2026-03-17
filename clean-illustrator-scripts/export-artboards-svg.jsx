/**
 * Export by Artboards
 * Loops every artboard and exports one SVG per artboard.
 * Filename = sanitized artboard name.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var CSS_MODE         = SVGCSSPropertyLocation.PRESENTATIONATTRIBUTES;
var FONT_MODE        = SVGFontType.OUTLINEFONT;
var COORD_PRECISION  = 3;
var EMBED_IMAGES     = true;
var COMPRESSED       = false;
var ENCODING         = SVGDocumentEncoding.UTF8;
var OUTPUT_SUBFOLDER = "";  // "" = same folder as .ai, or e.g. "svg-export"
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    if (!doc.saved) { alert("Save the document first."); return; }

    // --- helpers ---
    function sanitize(str) {
        return str.replace(/[\/\\:*?"<>|]/g, "_");
    }

    // --- output folder ---
    var outFolder = doc.path;
    if (OUTPUT_SUBFOLDER !== "") {
        outFolder = new Folder(doc.path + "/" + OUTPUT_SUBFOLDER);
        if (!outFolder.exists) outFolder.create();
    }

    var ext = COMPRESSED ? ".svgz" : ".svg";
    var count = doc.artboards.length;

    for (var i = 0; i < count; i++) {
        var ab = doc.artboards[i];
        var name = sanitize(ab.name);

        var opts = new ExportOptionsSVG();
        opts.cssProperties        = CSS_MODE;
        opts.fontType             = FONT_MODE;
        opts.coordinatePrecision  = COORD_PRECISION;
        opts.embedRasterImages    = EMBED_IMAGES;
        opts.compressed           = COMPRESSED;
        opts.documentEncoding     = ENCODING;
        opts.DTD                  = SVGDTDVersion.SVG1_1;
        opts.saveMultipleArtboards = true;
        opts.artboardRange        = String(i + 1); // 1-based

        var outFile = new File(outFolder + "/" + name + ext);
        doc.exportFile(outFile, ExportType.SVG, opts);
    }

    alert("Exported " + count + " artboard" + (count !== 1 ? "s" : "") + ".");
})();
