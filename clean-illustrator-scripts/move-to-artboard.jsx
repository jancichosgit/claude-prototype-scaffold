/**
 * Move Selection to Artboard
 * Shows a dropdown of all artboards. Moves selection to center of chosen artboard.
 * Sets that artboard active and centers the view.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var CENTER_ON_ARTBOARD = true; // true = center selection on target artboard
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    var sel = doc.selection;
    if (!sel || sel.length === 0) { alert("Nothing selected."); return; }

    // build artboard list
    var abNames = [];
    for (var i = 0; i < doc.artboards.length; i++) {
        abNames.push((i + 1) + ": " + doc.artboards[i].name);
    }

    // --- ScriptUI dialog ---
    var dlg = new Window("dialog", "Move to Artboard");
    dlg.orientation = "column";
    dlg.alignChildren = ["fill", "top"];

    dlg.add("statictext", undefined, "Choose target artboard:");
    var dd = dlg.add("dropdownlist", undefined, abNames);
    dd.selection = 0;

    var btns = dlg.add("group");
    btns.alignment = ["right", "bottom"];
    btns.add("button", undefined, "Cancel", { name: "cancel" });
    btns.add("button", undefined, "OK", { name: "ok" });

    if (dlg.show() !== 1) return;

    var targetIdx = dd.selection.index;
    var abRect = doc.artboards[targetIdx].artboardRect; // [left, top, right, bottom]

    if (CENTER_ON_ARTBOARD) {
        // artboard center
        var abCx = (abRect[0] + abRect[2]) / 2;
        var abCy = (abRect[1] + abRect[3]) / 2;

        // selection bounding box center
        var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (var j = 0; j < sel.length; j++) {
            var gb = sel[j].geometricBounds;
            if (gb[0] < minX) minX = gb[0];
            if (gb[2] > maxX) maxX = gb[2];
            if (gb[3] < minY) minY = gb[3]; // bottom (lower Y)
            if (gb[1] > maxY) maxY = gb[1]; // top    (higher Y)
        }
        var selCx = (minX + maxX) / 2;
        var selCy = (minY + maxY) / 2;

        var dx = abCx - selCx;
        var dy = abCy - selCy;

        for (var k = 0; k < sel.length; k++) {
            sel[k].translate(dx, dy);
        }
    }

    // activate artboard + center view
    doc.artboards.setActiveArtboardIndex(targetIdx);
    var abCenterX = (abRect[0] + abRect[2]) / 2;
    var abCenterY = (abRect[1] + abRect[3]) / 2;
    doc.views[0].centerPoint = [abCenterX, abCenterY];

    alert("Moved to artboard: " + doc.artboards[targetIdx].name);
})();
