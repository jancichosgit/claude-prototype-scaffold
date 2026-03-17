/**
 * Layers from Text
 * Reads lines from a selected text frame or a dialog prompt.
 * Creates one top-level layer per line. Optionally creates matching artboards.
 *
 * Configure the placeholders below, then run via File > Scripts.
 */

// ── CONFIG ──────────────────────────────────────────────────────────────────
var CREATE_ARTBOARDS = true;      // also create an artboard per layer
var ARTBOARD_WIDTH   = 800;       // points
var ARTBOARD_HEIGHT  = 600;       // points
var ARTBOARD_GAP     = 20;        // gap between stacked artboards in points
var SOURCE           = "prompt";  // "selection" = read from selected text frame, "prompt" = dialog input
// ── END CONFIG ──────────────────────────────────────────────────────────────

(function () {
    if (app.documents.length === 0) { alert("No document open."); return; }

    var doc = app.activeDocument;
    var names = [];

    // --- get names ---
    if (SOURCE === "selection") {
        var sel = doc.selection;
        if (!sel || sel.length === 0 || sel[0].typename !== "TextFrame") {
            alert("Select a text frame first.");
            return;
        }
        var text = sel[0].contents;
        names = text.split(/\r\n|\r|\n/);
    } else {
        // ScriptUI multiline dialog
        var dlg = new Window("dialog", "Layers from Text");
        dlg.orientation = "column";
        dlg.alignChildren = ["fill", "top"];

        dlg.add("statictext", undefined, "Enter one layer name per line:");
        var input = dlg.add("edittext", undefined, "", { multiline: true });
        input.preferredSize = [400, 300];

        var btns = dlg.add("group");
        btns.alignment = ["right", "bottom"];
        btns.add("button", undefined, "Cancel", { name: "cancel" });
        btns.add("button", undefined, "OK", { name: "ok" });

        if (dlg.show() !== 1) return; // cancelled
        names = input.text.split(/\r\n|\r|\n/);
    }

    // filter empties
    var cleaned = [];
    for (var i = 0; i < names.length; i++) {
        var n = names[i].replace(/^\s+|\s+$/g, ""); // trim
        if (n !== "") cleaned.push(n);
    }
    if (cleaned.length === 0) { alert("No names provided."); return; }

    // --- create layers + artboards ---
    for (var j = 0; j < cleaned.length; j++) {
        var lyr = doc.layers.add();
        lyr.name = cleaned[j];

        if (CREATE_ARTBOARDS) {
            var yOffset = j * (ARTBOARD_HEIGHT + ARTBOARD_GAP);
            var ab = doc.artboards.add([
                0,                              // left
                -(yOffset),                     // top
                ARTBOARD_WIDTH,                 // right
                -(yOffset + ARTBOARD_HEIGHT)    // bottom
            ]);
            ab.name = cleaned[j];
        }
    }

    var msg = "Created " + cleaned.length + " layer" + (cleaned.length !== 1 ? "s" : "");
    if (CREATE_ARTBOARDS) msg += " + artboards";
    alert(msg + ".");
})();
