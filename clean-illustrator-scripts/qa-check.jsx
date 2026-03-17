/**
 * QA Check
 * Walks all page items in the document. Checks against configurable rules.
 * Flags violations by renaming and optionally moving to an inspection layer.
 * Exports a text report next to the .ai file.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
// Fill colors: array of [R,G,B] values (0–255) that are allowed, or "any" to skip check
var ALLOWED_FILL_COLORS  = "any"; // e.g. [[0,0,0], [255,255,255]] or "any"

// Stroke widths: array of allowed widths in pt, or "any" to skip check
var ALLOWED_STROKE_WIDTHS = "any"; // e.g. [1, 2, 4] or "any"

var MAX_OPACITY          = 100;          // items with opacity below this are flagged (0–100)
var ALLOW_SPOT_COLORS    = false;        // false = spot colors flagged
var ALLOW_RASTER_ITEMS   = false;        // false = embedded rasters flagged
var ALLOW_PLUGIN_ITEMS   = false;        // false = PluginItems (live effects proxy) flagged

var VIOLATION_PREFIX     = "INSPECT_";   // prefix added to flagged item names
var MOVE_TO_LAYER        = "Inspection"; // move flagged items here, "" = don't move
var REPORT_FILE          = true;         // export violation report as .txt
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;

    // --- helpers ---
    function ensureLayer(name) {
        try { return doc.layers.getByName(name); } catch (e) {
            var lyr = doc.layers.add();
            lyr.name = name;
            return lyr;
        }
    }

    function rgbMatch(color, allowed) {
        if (allowed === "any") return true;
        if (color.typename !== "RGBColor") return true; // only check RGB
        for (var i = 0; i < allowed.length; i++) {
            if (Math.round(color.red) === allowed[i][0] &&
                Math.round(color.green) === allowed[i][1] &&
                Math.round(color.blue) === allowed[i][2]) {
                return true;
            }
        }
        return false;
    }

    function strokeMatch(width, allowed) {
        if (allowed === "any") return true;
        for (var i = 0; i < allowed.length; i++) {
            if (Math.abs(width - allowed[i]) < 0.01) return true;
        }
        return false;
    }

    // --- state ---
    var inspLayer = (MOVE_TO_LAYER !== "") ? ensureLayer(MOVE_TO_LAYER) : null;
    var violations = [];

    function processItem(item, path) {
        var reasons = [];
        var itemPath = path + "/" + (item.name || item.typename);

        // opacity check
        if (item.opacity < MAX_OPACITY) {
            reasons.push("opacity=" + item.opacity + "% (min " + MAX_OPACITY + "%)");
        }

        // raster check
        if (!ALLOW_RASTER_ITEMS && item.typename === "RasterItem") {
            reasons.push("raster image");
        }

        // plugin item (live effects proxy)
        if (!ALLOW_PLUGIN_ITEMS && item.typename === "PluginItem") {
            reasons.push("plugin/live-effect item");
        }

        // fill/stroke checks — only on items that have these properties
        if (item.typename === "PathItem" || item.typename === "CompoundPathItem") {
            // fill color
            if (item.filled && ALLOWED_FILL_COLORS !== "any") {
                if (!rgbMatch(item.fillColor, ALLOWED_FILL_COLORS)) {
                    reasons.push("fill color not in allowed list");
                }
            }

            // spot color check
            if (!ALLOW_SPOT_COLORS && item.filled && item.fillColor.typename === "SpotColor") {
                reasons.push("spot fill color");
            }
            if (!ALLOW_SPOT_COLORS && item.stroked && item.strokeColor.typename === "SpotColor") {
                reasons.push("spot stroke color");
            }

            // stroke width
            if (item.stroked && ALLOWED_STROKE_WIDTHS !== "any") {
                if (!strokeMatch(item.strokeWidth, ALLOWED_STROKE_WIDTHS)) {
                    reasons.push("stroke width " + item.strokeWidth + "pt not allowed");
                }
            }
        }

        // flag if violations found
        if (reasons.length > 0) {
            // rename
            if (item.name.indexOf(VIOLATION_PREFIX) !== 0) {
                item.name = VIOLATION_PREFIX + (item.name || item.typename);
            }

            violations.push({
                path: itemPath,
                name: item.name,
                reasons: reasons.join("; ")
            });

            // move to inspection layer
            if (inspLayer) {
                try { item.move(inspLayer, ElementPlacement.PLACEATEND); } catch (e) { /* skip locked */ }
            }
        }

        // recurse into groups
        if (item.typename === "GroupItem") {
            for (var g = item.pageItems.length - 1; g >= 0; g--) {
                processItem(item.pageItems[g], itemPath);
            }
        }
    }

    // --- walk all layers ---
    function walkLayer(layer, path) {
        var layerPath = path + "/" + layer.name;
        for (var i = layer.pageItems.length - 1; i >= 0; i--) {
            processItem(layer.pageItems[i], layerPath);
        }
        for (var s = 0; s < layer.layers.length; s++) {
            walkLayer(layer.layers[s], layerPath);
        }
    }

    for (var L = 0; L < doc.layers.length; L++) {
        if (doc.layers[L].name === MOVE_TO_LAYER) continue; // skip the inspection layer itself
        walkLayer(doc.layers[L], "");
    }

    // --- report ---
    if (REPORT_FILE && doc.saved && violations.length > 0) {
        var reportPath = doc.path + "/" + doc.name.replace(/\.[^.]+$/, "") + "_qa-report.txt";
        var f = new File(reportPath);
        f.open("w");
        f.writeln("QA Report — " + doc.name);
        f.writeln("Date: " + new Date().toLocaleString());
        f.writeln("Violations: " + violations.length);
        f.writeln("─".repeat ? "─".repeat(60) : "------------------------------------------------------------");
        for (var v = 0; v < violations.length; v++) {
            f.writeln((v + 1) + ". " + violations[v].name);
            f.writeln("   Path: " + violations[v].path);
            f.writeln("   Reason: " + violations[v].reasons);
            f.writeln("");
        }
        f.close();
    }

    var moved = (inspLayer && violations.length > 0) ? " → moved to \"" + MOVE_TO_LAYER + "\"" : "";
    alert(violations.length + " violation" + (violations.length !== 1 ? "s" : "") + " found" + moved + ".");
})();
