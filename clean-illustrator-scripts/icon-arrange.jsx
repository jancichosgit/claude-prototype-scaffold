/**
 * Multiselect Icon Arrange
 * Takes selected items → creates numbered layers + artboards → resizes to target → stacks vertically.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var PREFIX        = "icon";     // name prefix
var START_NUMBER  = 1;
var ZERO_PAD_LEN  = 3;          // "001", "002", …
var TARGET_WIDTH  = 64;          // artboard width in points
var TARGET_HEIGHT = 64;          // artboard height in points
var ARTBOARD_GAP  = 20;          // gap between artboards in points
var FIT_MODE      = "contain";   // "contain" = uniform scale, "stretch" = non-uniform
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    var sel = doc.selection;
    if (!sel || sel.length === 0) { alert("Nothing selected."); return; }

    // --- helpers ---
    function zeroPad(num, digits) {
        var s = String(num);
        while (s.length < digits) s = "0" + s;
        return s;
    }

    // Sort selection: left-to-right, then top-to-bottom (stable ordering)
    var items = [];
    for (var i = 0; i < sel.length; i++) items.push(sel[i]);
    items.sort(function (a, b) {
        var ay = a.geometricBounds[1]; // top Y (higher = further up)
        var by = b.geometricBounds[1];
        if (Math.abs(ay - by) > 5) return by - ay; // top-to-bottom (higher Y first)
        return a.geometricBounds[0] - b.geometricBounds[0]; // left-to-right
    });

    for (var idx = 0; idx < items.length; idx++) {
        var item = items[idx];
        var name = PREFIX + "_" + zeroPad(START_NUMBER + idx, ZERO_PAD_LEN);

        // create layer
        var lyr = doc.layers.add();
        lyr.name = name;

        // move item into layer
        item.move(lyr, ElementPlacement.PLACEATEND);

        // scale to fit target
        var w = item.width;
        var h = item.height;
        var scaleX, scaleY;

        if (FIT_MODE === "contain") {
            var s = Math.min(TARGET_WIDTH / w, TARGET_HEIGHT / h);
            scaleX = s * 100;
            scaleY = s * 100;
        } else { // stretch
            scaleX = (TARGET_WIDTH / w) * 100;
            scaleY = (TARGET_HEIGHT / h) * 100;
        }
        item.resize(scaleX, scaleY);

        // artboard position — stacked vertically
        var yOffset = idx * (TARGET_HEIGHT + ARTBOARD_GAP);
        var abRect = [
            0,                          // left
            -(yOffset),                 // top  (Y goes up in Illustrator)
            TARGET_WIDTH,               // right
            -(yOffset + TARGET_HEIGHT)  // bottom
        ];

        var ab = doc.artboards.add(abRect);
        ab.name = name;

        // center item on its artboard
        var abCx = (abRect[0] + abRect[2]) / 2;
        var abCy = (abRect[1] + abRect[3]) / 2;

        var gb = item.geometricBounds;
        var itemCx = (gb[0] + gb[2]) / 2;
        var itemCy = (gb[1] + gb[3]) / 2;

        item.translate(abCx - itemCx, abCy - itemCy);
    }

    alert("Arranged " + items.length + " icon" + (items.length !== 1 ? "s" : "") + ".");
})();
