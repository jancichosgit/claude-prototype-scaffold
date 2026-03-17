/**
 * Flag Bad Items
 * Finds items with default/empty names and renames + moves them to a prep layer.
 * Light naming hygiene pass.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var BAD_NAMES      = ["<Path>", "<Group>", "<Clip Group>", "<Compound Path>", ""]; // names to flag
var RENAME_PREFIX  = "UNNAMED_";  // prefix for renamed items
var PREP_LAYER     = "Prep";      // layer to move flagged items into
var AUTO_NUMBER    = true;        // append sequential number to renamed items
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;

    // --- helpers ---
    function zeroPad(num, digits) {
        var s = String(num);
        while (s.length < digits) s = "0" + s;
        return s;
    }

    function ensureLayer(name) {
        try { return doc.layers.getByName(name); } catch (e) {
            var lyr = doc.layers.add();
            lyr.name = name;
            return lyr;
        }
    }

    function isBadName(name) {
        for (var b = 0; b < BAD_NAMES.length; b++) {
            if (name === BAD_NAMES[b]) return true;
        }
        return false;
    }

    // --- state ---
    var prepLyr = ensureLayer(PREP_LAYER);
    var counter = 1;
    var flagged = 0;

    function processItem(item) {
        // recurse into groups first (process children before potentially moving the group)
        if (item.typename === "GroupItem") {
            for (var g = item.pageItems.length - 1; g >= 0; g--) {
                processItem(item.pageItems[g]);
            }
        }

        if (isBadName(item.name)) {
            var newName = RENAME_PREFIX;
            if (AUTO_NUMBER) {
                newName += zeroPad(counter, 4) + "_";
                counter++;
            }
            newName += item.typename;
            item.name = newName;

            try { item.move(prepLyr, ElementPlacement.PLACEATEND); } catch (e) { /* locked */ }
            flagged++;
        }
    }

    // walk all layers (skip the prep layer itself)
    for (var L = 0; L < doc.layers.length; L++) {
        if (doc.layers[L].name === PREP_LAYER) continue;
        var layer = doc.layers[L];
        for (var i = layer.pageItems.length - 1; i >= 0; i--) {
            processItem(layer.pageItems[i]);
        }
        // sublayers
        for (var s = 0; s < layer.layers.length; s++) {
            var sub = layer.layers[s];
            for (var si = sub.pageItems.length - 1; si >= 0; si--) {
                processItem(sub.pageItems[si]);
            }
        }
    }

    alert("Flagged " + flagged + " item" + (flagged !== 1 ? "s" : "") + " → \"" + PREP_LAYER + "\" layer.");
})();
